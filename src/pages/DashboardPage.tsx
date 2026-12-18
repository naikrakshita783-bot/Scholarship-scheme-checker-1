import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  LogOut,
  ShieldCheck,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import {
  CASTE_OPTIONS,
  EDUCATION_OPTIONS,
  INDIAN_STATES,
  STATE_DISTRICTS,
  type CasteCategory,
  type EducationLevel,
  type StudentProfile,
  type UserAccount,
} from '../types/scholarship';
import type { ScholarshipScheme } from '../data/schemes';
import { updateUserProfile } from '../utils/storage';
import {
  calculateAgeFromDob,
  evaluateEligibilityFromProfile,
  getMaxAllowedDobDate,
  isDobValid,
  validateAgeVsEducation,
  validatePinForDistrict,
  validateProfileForSave,
} from '../utils/validation';
import {
  compareIncomeWithProfile,
  compareMarksWithProfile,
  extractDocumentTextWithOcr,
  extractIncomeNumberFromOcr,
  extractMarksPercentageFromOcr,
} from '../utils/ocrNumbers';

interface DashboardPageProps {
  user: UserAccount;
  onUserUpdated: (updated: UserAccount) => void;
  onLogout: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  user,
  onUserUpdated,
  onLogout,
}) => {
  // Section A — Profile state
  const [profile, setProfile] = useState<StudentProfile>(() => ({
    ...user.profile,
    state: user.profile.state || 'Karnataka',
  }));
  const [profileError, setProfileError] = useState('');
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  // Section B — OCR Number Verification state (client-side OCR only, zero Cloud AI)
  const marksInputRef = useRef<HTMLInputElement | null>(null);
  const incomeInputRef = useRef<HTMLInputElement | null>(null);

  const [marksFile, setMarksFile] = useState<File | null>(null);
  const [marksPreview, setMarksPreview] = useState<string>('');
  const [marksLoading, setMarksLoading] = useState(false);
  const [marksOcrError, setMarksOcrError] = useState('');
  const [extractedMarks, setExtractedMarks] = useState<number | null>(null);

  const [incomeFile, setIncomeFile] = useState<File | null>(null);
  const [incomePreview, setIncomePreview] = useState<string>('');
  const [incomeLoading, setIncomeLoading] = useState(false);
  const [incomeOcrError, setIncomeOcrError] = useState('');
  const [extractedIncome, setExtractedIncome] = useState<number | null>(null);

  // Section C — Profile Eligibility results
  const [eligibilityError, setEligibilityError] = useState('');
  const [eligibilityReasons, setEligibilityReasons] = useState<string[]>([]);
  const [matchedSchemes, setMatchedSchemes] = useState<ScholarshipScheme[]>([]);
  const [isEligible, setIsEligible] = useState(false);
  const [isEngineeringResult, setIsEngineeringResult] = useState(false);

  const maxDobDate = useMemo(() => getMaxAllowedDobDate(), []);
  const computedAge = useMemo(() => calculateAgeFromDob(profile.dob), [profile.dob]);

  const dobValidation = useMemo(() => {
    if (!profile.dob) return { valid: true as const };
    return isDobValid(profile.dob);
  }, [profile.dob]);

  const ageEducationStatus = useMemo(
    () => validateAgeVsEducation(computedAge, profile.education),
    [computedAge, profile.education],
  );

  const districtList = useMemo(
    () => (profile.state ? STATE_DISTRICTS[profile.state] || [] : []),
    [profile.state],
  );

  const livePinValidation = useMemo(() => {
    if (!profile.pinCode || profile.pinCode.length < 6) return { valid: true as const };
    return validatePinForDistrict(profile.pinCode, profile.state, profile.district);
  }, [profile.pinCode, profile.state, profile.district]);

  // Reactive comparison against current Profile Form Income & Marks %
  const incomeVerification = useMemo(() => {
    if (!incomeFile || incomeLoading || incomeOcrError) return null;
    return compareIncomeWithProfile(extractedIncome, profile.annualIncome);
  }, [incomeFile, incomeLoading, incomeOcrError, extractedIncome, profile.annualIncome]);

  const marksVerification = useMemo(() => {
    if (!marksFile || marksLoading || marksOcrError) return null;
    return compareMarksWithProfile(extractedMarks, profile.previousMarks);
  }, [marksFile, marksLoading, marksOcrError, extractedMarks, profile.previousMarks]);

  const canCheckEligibility =
    !marksLoading &&
    !incomeLoading &&
    incomeVerification?.status === 'verified' &&
    marksVerification?.status === 'verified';

  const resetEligibilityResult = () => {
    setIsEligible(false);
    setEligibilityError('');
    setEligibilityReasons([]);
    setMatchedSchemes([]);
    setIsEngineeringResult(false);
  };

  const handleStateChange = (newState: string) => {
    setProfile((prev) => ({
      ...prev,
      state: newState,
      district: '',
    }));
    setProfileError('');
    setProfileSavedMsg('');
    resetEligibilityResult();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError('');
    setProfileSavedMsg('');

    const nextProfile: StudentProfile = {
      ...profile,
      age: computedAge,
      pinCode: profile.pinCode.replace(/\D/g, '').slice(0, 6),
    };

    const err = validateProfileForSave(nextProfile);
    if (err) {
      setProfileError(err);
      return;
    }

    try {
      const updated = updateUserProfile(user.email, nextProfile);
      setProfile(updated.profile);
      onUserUpdated(updated);
      setProfileSavedMsg('Profile saved successfully!');
    } catch (saveErr) {
      setProfileError(saveErr instanceof Error ? saveErr.message : 'Unable to save profile.');
    }
  };

  const runMarksOcr = async (file: File) => {
    setMarksLoading(true);
    setMarksOcrError('');
    setExtractedMarks(null);
    try {
      const text = await extractDocumentTextWithOcr(file);
      const pct = extractMarksPercentageFromOcr(text);
      setExtractedMarks(pct);
    } catch (err) {
      setMarksOcrError(
        err instanceof Error ? err.message : 'Unable to scan Marks Card with OCR.',
      );
    } finally {
      setMarksLoading(false);
    }
  };

  const runIncomeOcr = async (file: File) => {
    setIncomeLoading(true);
    setIncomeOcrError('');
    setExtractedIncome(null);
    try {
      const text = await extractDocumentTextWithOcr(file);
      const amount = extractIncomeNumberFromOcr(text);
      setExtractedIncome(amount);
    } catch (err) {
      setIncomeOcrError(
        err instanceof Error ? err.message : 'Unable to scan Income Certificate with OCR.',
      );
    } finally {
      setIncomeLoading(false);
    }
  };

  const handleMarksSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    if (marksPreview) URL.revokeObjectURL(marksPreview);
    setMarksFile(picked);
    setMarksPreview(picked.type.startsWith('image/') ? URL.createObjectURL(picked) : '');
    resetEligibilityResult();
    void runMarksOcr(picked);
  };

  const handleRemoveMarksFile = () => {
    if (marksPreview) URL.revokeObjectURL(marksPreview);
    setMarksFile(null);
    setMarksPreview('');
    setMarksLoading(false);
    setMarksOcrError('');
    setExtractedMarks(null);
    if (marksInputRef.current) {
      marksInputRef.current.value = '';
    }
    resetEligibilityResult();
  };

  const handleIncomeSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    if (incomePreview) URL.revokeObjectURL(incomePreview);
    setIncomeFile(picked);
    setIncomePreview(picked.type.startsWith('image/') ? URL.createObjectURL(picked) : '');
    resetEligibilityResult();
    void runIncomeOcr(picked);
  };

  const handleRemoveIncomeFile = () => {
    if (incomePreview) URL.revokeObjectURL(incomePreview);
    setIncomeFile(null);
    setIncomePreview('');
    setIncomeLoading(false);
    setIncomeOcrError('');
    setExtractedIncome(null);
    if (incomeInputRef.current) {
      incomeInputRef.current.value = '';
    }
    resetEligibilityResult();
  };

  const handleCheckEligibility = () => {
    setEligibilityError('');
    setEligibilityReasons([]);
    setMatchedSchemes([]);
    setIsEligible(false);
    setIsEngineeringResult(false);

    if (!incomeFile || incomeVerification?.status !== 'verified') {
      setEligibilityError(
        incomeVerification?.message ||
          'Please upload and verify your Income Certificate before checking eligibility.',
      );
      return;
    }

    if (!marksFile || marksVerification?.status !== 'verified') {
      setEligibilityError(
        marksVerification?.message ||
          'Please upload and verify your Marks Card before checking eligibility.',
      );
      return;
    }

    const currentProfile: StudentProfile = {
      ...profile,
      age: computedAge,
      pinCode: profile.pinCode.replace(/\D/g, '').slice(0, 6),
    };

    const outcome = evaluateEligibilityFromProfile(currentProfile);
    if (!outcome.eligible) {
      setEligibilityError(outcome.reasons.join(' '));
      return;
    }

    setEligibilityReasons(outcome.reasons);
    setMatchedSchemes(outcome.matchedSchemes);
    setIsEngineeringResult(outcome.isEngineering);
    setIsEligible(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* 3-zone Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <span className="text-lg font-bold tracking-tight text-blue-700 whitespace-nowrap shrink-0">
            Scholarship Finder
          </span>

          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600 truncate">
            <span className="font-medium text-slate-900 truncate">Welcome, {user.fullName}!</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs text-slate-500">{user.mobile}</span>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Welcome, {user.fullName}!
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {user.email} <span aria-hidden="true">·</span>{' '}
            <span className="font-mono">{user.mobile}</span>
          </p>
        </div>

        {/* Official Portal Security Note */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3.5 text-sm font-medium text-blue-900"
        >
          <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
          <span>
            Final verification, Aadhaar OTP, Bank Details will be handled securely by Official
            Government Portal. We do NOT collect Aadhaar, Bank Details here.
          </span>
        </div>

        {/* SECTION A — MY PROFILE */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">Section A — My Profile</h2>
            <p className="mt-1 text-sm text-slate-600">
              Fill your profile details below. Annual Income and Marks % will be verified against
              your uploaded certificates using OCR.
            </p>
          </div>

          {profileError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            >
              <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{profileError}</span>
            </div>
          )}

          {profileSavedMsg && (
            <div
              role="status"
              className="mb-5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{profileSavedMsg}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="prof-dob" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Date of Birth (DOB)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="prof-dob"
                    type="date"
                    max={maxDobDate}
                    required
                    value={profile.dob}
                    onChange={(e) => {
                      setProfile((prev) => ({ ...prev, dob: e.target.value }));
                      setProfileError('');
                      setProfileSavedMsg('');
                    }}
                    className="flex-1 min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                  {computedAge !== null && (
                    <span className="font-mono text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0">
                      Age: {computedAge} yrs
                    </span>
                  )}
                </div>
                {!dobValidation.valid && dobValidation.error && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">{dobValidation.error}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="prof-education"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Education
                </label>
                <select
                  id="prof-education"
                  required
                  value={profile.education}
                  onChange={(e) => {
                    setProfile((prev) => ({
                      ...prev,
                      education: e.target.value as EducationLevel | '',
                    }));
                    setProfileError('');
                    setProfileSavedMsg('');
                    resetEligibilityResult();
                  }}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">Select Education Level</option>
                  {EDUCATION_OPTIONS.map((edu) => (
                    <option key={edu} value={edu}>
                      {edu}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {ageEducationStatus.status !== 'idle' && (
              <div
                role={ageEducationStatus.status === 'red' ? 'alert' : 'status'}
                className={`flex items-center gap-2.5 rounded-lg border px-4 py-2.5 text-sm font-semibold ${
                  ageEducationStatus.status === 'red'
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                }`}
              >
                {ageEducationStatus.status === 'red' ? (
                  <XCircle className="w-4 h-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                )}
                <span>{ageEducationStatus.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="prof-state" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  State
                </label>
                <select
                  id="prof-state"
                  required
                  value={profile.state}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prof-district"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  District
                </label>
                <select
                  id="prof-district"
                  required
                  disabled={!profile.state}
                  value={profile.district}
                  onChange={(e) => {
                    setProfile((prev) => ({ ...prev, district: e.target.value }));
                    setProfileError('');
                    setProfileSavedMsg('');
                  }}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">
                    {profile.state ? 'Choose District' : 'Select State First'}
                  </option>
                  {districtList.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="prof-pin" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  PIN Code
                </label>
                <input
                  id="prof-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={profile.pinCode}
                  onChange={(e) => {
                    setProfile((prev) => ({
                      ...prev,
                      pinCode: e.target.value.replace(/\D/g, '').slice(0, 6),
                    }));
                    setProfileError('');
                    setProfileSavedMsg('');
                  }}
                  placeholder="6-digit PIN (e.g. 581320)"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {!livePinValidation.valid && livePinValidation.error && (
                  <p className="mt-1.5 text-xs font-semibold text-red-600">
                    {livePinValidation.error}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="prof-college" className="block text-sm font-semibold text-slate-800 mb-1.5">
                College Name
              </label>
              <input
                id="prof-college"
                type="text"
                minLength={5}
                required
                value={profile.collegeName}
                onChange={(e) => {
                  setProfile((prev) => ({ ...prev, collegeName: e.target.value }));
                  setProfileError('');
                  setProfileSavedMsg('');
                }}
                placeholder="e.g. Anjuman Institute of Management and Engineering, Bhatkal"
                className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label htmlFor="prof-caste" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Caste Category
                </label>
                <select
                  id="prof-caste"
                  value={profile.casteCategory}
                  onChange={(e) => {
                    setProfile((prev) => ({
                      ...prev,
                      casteCategory: e.target.value as CasteCategory,
                    }));
                    setProfileError('');
                    setProfileSavedMsg('');
                    resetEligibilityResult();
                  }}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {CASTE_OPTIONS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="prof-income" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Annual Family Income (Rs.)
                </label>
                <input
                  id="prof-income"
                  type="number"
                  min={0}
                  required
                  value={profile.annualIncome}
                  onChange={(e) => {
                    setProfile((prev) => ({ ...prev, annualIncome: e.target.value }));
                    setProfileError('');
                    setProfileSavedMsg('');
                    resetEligibilityResult();
                  }}
                  placeholder="e.g. 180000"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <label htmlFor="prof-marks" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Previous Marks %
                </label>
                <input
                  id="prof-marks"
                  type="number"
                  step="0.1"
                  min={0}
                  max={100}
                  required
                  value={profile.previousMarks}
                  onChange={(e) => {
                    setProfile((prev) => ({ ...prev, previousMarks: e.target.value }));
                    setProfileError('');
                    setProfileSavedMsg('');
                    resetEligibilityResult();
                  }}
                  placeholder="e.g. 82.5"
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="min-h-[44px] rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* SECTION B — OCR NUMBER VERIFICATION & CHECK ELIGIBILITY */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Section B — Check Eligibility (Upload &amp; Verify Numbers)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Upload your Marks Card and Income Certificate. OCR checks only that Marks % (within 5%)
              and Annual Income (within 10%) match your Profile Details above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Marks Card Upload + OCR % Check */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">1. Marks Card</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Image or PDF · OCR verifies Marks % matches Profile (max 5% difference)
                </p>

                <input
                  ref={marksInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={handleMarksSelect}
                />

                <button
                  type="button"
                  onClick={() => marksInputRef.current?.click()}
                  className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-blue-700 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                >
                  <Upload className="w-4 h-4 shrink-0" />
                  <span>{marksFile ? 'Change Marks Card' : 'Upload Marks Card'}</span>
                </button>

                {marksFile && (
                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        {marksPreview && (
                          <img
                            src={marksPreview}
                            alt="Uploaded Marks Card preview"
                            className="w-8 h-8 rounded object-cover border border-slate-200 shrink-0"
                          />
                        )}
                        <span className="font-semibold text-slate-800 truncate">
                          {marksFile.name}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveMarksFile}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove File</span>
                      </button>
                    </div>

                    {marksLoading && (
                      <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700">
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>Scanning Marks % with OCR...</span>
                      </div>
                    )}

                    {marksOcrError && !marksLoading && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700"
                      >
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{marksOcrError}</span>
                      </div>
                    )}

                    {marksVerification && !marksLoading && !marksOcrError && (
                      <div
                        role={marksVerification.status === 'verified' ? 'status' : 'alert'}
                        className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold ${
                          marksVerification.status === 'verified'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-red-200 bg-red-50 text-red-700'
                        }`}
                      >
                        {marksVerification.status === 'verified' ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5">
                          <p>{marksVerification.message}</p>
                          {extractedMarks !== null && (
                            <p className="font-mono text-[11px] opacity-85">
                              OCR Marks: {extractedMarks}% · Profile: {profile.previousMarks || '—'}%
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Income Certificate Upload + OCR Amount Check */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">2. Income Certificate</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Image or PDF · OCR verifies Annual Income matches Profile (within 10%)
                </p>

                <input
                  ref={incomeInputRef}
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={handleIncomeSelect}
                />

                <button
                  type="button"
                  onClick={() => incomeInputRef.current?.click()}
                  className="mt-3 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-blue-700 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                >
                  <Upload className="w-4 h-4 shrink-0" />
                  <span>
                    {incomeFile ? 'Change Income Certificate' : 'Upload Income Certificate'}
                  </span>
                </button>

                {incomeFile && (
                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        {incomePreview && (
                          <img
                            src={incomePreview}
                            alt="Uploaded Income Certificate preview"
                            className="w-8 h-8 rounded object-cover border border-slate-200 shrink-0"
                          />
                        )}
                        <span className="font-semibold text-slate-800 truncate">
                          {incomeFile.name}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveIncomeFile}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove File</span>
                      </button>
                    </div>

                    {incomeLoading && (
                      <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700">
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>Scanning Annual Income with OCR...</span>
                      </div>
                    )}

                    {incomeOcrError && !incomeLoading && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700"
                      >
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{incomeOcrError}</span>
                      </div>
                    )}

                    {incomeVerification && !incomeLoading && !incomeOcrError && (
                      <div
                        role={incomeVerification.status === 'verified' ? 'status' : 'alert'}
                        className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-xs font-semibold ${
                          incomeVerification.status === 'verified'
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-red-200 bg-red-50 text-red-700'
                        }`}
                      >
                        {incomeVerification.status === 'verified' ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5">
                          <p>{incomeVerification.message}</p>
                          {extractedIncome !== null && (
                            <p className="font-mono text-[11px] opacity-85">
                              OCR Income: Rs. {extractedIncome.toLocaleString('en-IN')} · Profile: Rs.{' '}
                              {profile.annualIncome
                                ? Number(profile.annualIncome).toLocaleString('en-IN')
                                : '—'}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {eligibilityError && (
            <div
              role="alert"
              className="mt-5 flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{eligibilityError}</span>
            </div>
          )}

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-slate-500">
              {canCheckEligibility
                ? 'Both Marks % and Annual Income are verified! Click Check Eligibility to view schemes.'
                : 'Upload both Marks Card and Income Certificate so OCR numbers match your profile before checking eligibility.'}
            </p>
            <button
              type="button"
              onClick={handleCheckEligibility}
              disabled={!canCheckEligibility}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              {(marksLoading || incomeLoading) && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Check Eligibility</span>
            </button>
          </div>
        </section>

        {/* SECTION C — ELIGIBLE SCHEMES */}
        {isEligible && (
          <section className="bg-white border border-emerald-200 rounded-xl p-6 sm:p-8">
            <div className="flex items-start gap-3 mb-5">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Section C — Eligible ({matchedSchemes.length}{' '}
                  {matchedSchemes.length === 1 ? 'Scheme' : 'Schemes'} Found)
                </h2>
                <p className="mt-1 text-sm text-emerald-700 font-medium">
                  Eligible based on Profile Details ({eligibilityReasons.join(' · ')}).
                  {isEngineeringResult ? ' Showing Engineering & Higher Education scholarships.' : ''}
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {matchedSchemes.map((scheme, index) => (
                <div
                  key={scheme.id}
                  className="p-4 sm:p-5 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {index + 1}. {scheme.name}
                      </h3>
                      <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded px-2 py-0.5">
                        {scheme.provider}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{scheme.description}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                      <span className="font-mono font-semibold text-emerald-700">
                        {scheme.amount}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Last Date: {scheme.lastDate}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-xs text-slate-500">
                        Max Income: Rs. {scheme.eligibility.maxIncome.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <a
                    href={scheme.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Apply on Official Portal</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs text-slate-600">
              Final verification, Aadhaar OTP, Bank Details will be handled securely by Official
              Government Portal. We do NOT collect Aadhaar, Bank Details here.
            </p>
          </section>
        )}
      </main>
    </div>
  );
};
