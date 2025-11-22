import { useState } from 'react';
import { Briefcase, UserCircle, Github, Upload } from 'lucide-react';
import { registerUser, UserProfile } from '../lib/auth';

interface SignupFlowProps {
  onClose: () => void;
  onSignupComplete: (credentials: { username: string; password: string }) => void;
}

export function SignupFlow({ onClose, onSignupComplete }: SignupFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    role: undefined,
    username: '',
    password: '',
    email: '',
    phone: '',
    avatar_url: '',
    bio: '',
    location: '',
    skills: [],
    joined_group: false,
    added_friends: false,
  });
  const [usernameSuffix, setUsernameSuffix] = useState('.dev');
  const [verificationMethod, setVerificationMethod] = useState<'email' | 'phone' | 'oauth' | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const totalSteps = 6;

  const canProceedStep1 = formData.role !== undefined;
  const canProceedStep2 = formData.username && formData.username.length > 0;
  const canProceedStep3 = formData.password && formData.password.length >= 6;
  const canProceedStep4 =
    (verificationMethod === 'email' && formData.email) ||
    (verificationMethod === 'phone' && formData.phone) ||
    verificationMethod === 'oauth';
  const canProceedStep6 = formData.joined_group === true;

  const handleNext = async () => {
    setError('');

    if (currentStep === 6) {
      setLoading(true);
      try {
        const fullUsername = formData.username + usernameSuffix;
        await registerUser({
          ...formData as UserProfile,
          username: fullUsername,
        });

        onSignupComplete({
          username: fullUsername,
          password: formData.password!,
        });
        onClose();
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Registration failed');
      } finally {
        setLoading(false);
      }
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setError('');
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen flex flex-col">
        <div className="max-w-2xl mx-auto w-full px-6 py-12 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div key={i} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                      i + 1 === currentStep
                        ? 'bg-black text-white'
                        : i + 1 < currentStep
                        ? 'bg-black text-white'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {i + 1}
                  </div>
                  {i < totalSteps - 1 && (
                    <div
                      className={`w-8 h-0.5 transition-colors ${
                        i + 1 < currentStep ? 'bg-black' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-black transition-colors text-2xl"
            >
              ×
            </button>
          </div>

          <div className="flex-1 flex flex-col">
            {currentStep === 1 && <Step1 formData={formData} setFormData={setFormData} />}
            {currentStep === 2 && <Step2 formData={formData} setFormData={setFormData} usernameSuffix={usernameSuffix} setUsernameSuffix={setUsernameSuffix} />}
            {currentStep === 3 && <Step3 formData={formData} setFormData={setFormData} />}
            {currentStep === 4 && <Step4 formData={formData} setFormData={setFormData} verificationMethod={verificationMethod} setVerificationMethod={setVerificationMethod} />}
            {currentStep === 5 && <Step5 formData={formData} setFormData={setFormData} />}
            {currentStep === 6 && <Step6 formData={formData} setFormData={setFormData} />}

            {error && (
              <div className="text-red-500 text-sm text-center bg-red-50 py-3 rounded-xl mt-6">
                {error}
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-12">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex-1 py-4 border-2 border-gray-200 text-black rounded-full text-lg font-medium hover:border-black transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-gray-200"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !canProceedStep1) ||
                (currentStep === 2 && !canProceedStep2) ||
                (currentStep === 3 && !canProceedStep3) ||
                (currentStep === 4 && !canProceedStep4) ||
                (currentStep === 6 && !canProceedStep6) ||
                loading
              }
              className="flex-1 py-4 bg-black text-white rounded-full text-lg font-medium hover:bg-gray-900 transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-black"
            >
              {loading ? 'Creating account...' : currentStep === 6 ? 'Complete' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step1({ formData, setFormData }: any) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-semibold text-black mb-3">Select your role</h2>
        <p className="text-gray-500">Choose how you'll use the platform</p>
      </div>

      <div className="grid gap-4 mt-8">
        <button
          onClick={() => setFormData({ ...formData, role: 'job_seeker' })}
          className={`p-8 rounded-3xl border-2 transition-all text-left ${
            formData.role === 'job_seeker'
              ? 'bg-black border-black text-white'
              : 'bg-white border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-2xl ${
              formData.role === 'job_seeker' ? 'bg-white/10' : 'bg-gray-100'
            }`}>
              <UserCircle className={`w-8 h-8 ${
                formData.role === 'job_seeker' ? 'text-white' : 'text-black'
              }`} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">I'm a Job Seeker</h3>
              <p className={`text-sm ${
                formData.role === 'job_seeker' ? 'text-white/70' : 'text-gray-500'
              }`}>
                Looking for opportunities and connecting with employers
              </p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setFormData({ ...formData, role: 'employer' })}
          className={`p-8 rounded-3xl border-2 transition-all text-left ${
            formData.role === 'employer'
              ? 'bg-black border-black text-white'
              : 'bg-white border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-2xl ${
              formData.role === 'employer' ? 'bg-white/10' : 'bg-gray-100'
            }`}>
              <Briefcase className={`w-8 h-8 ${
                formData.role === 'employer' ? 'text-white' : 'text-black'
              }`} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">I'm an Employer</h3>
              <p className={`text-sm ${
                formData.role === 'employer' ? 'text-white/70' : 'text-gray-500'
              }`}>
                Hiring talent and posting job opportunities
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

function Step2({ formData, setFormData, usernameSuffix, setUsernameSuffix }: any) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-semibold text-black mb-3">Create your username</h2>
        <p className="text-gray-500">Choose a unique developer handle</p>
      </div>

      <div className="mt-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            placeholder="jasur"
            className="flex-1 px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-black transition-colors text-lg"
          />
          <select
            value={usernameSuffix}
            onChange={(e) => setUsernameSuffix(e.target.value)}
            className="px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-black transition-colors text-lg bg-white"
          >
            <option value=".dev">.dev</option>
            <option value="_dev">_dev</option>
          </select>
        </div>
        {formData.username && (
          <p className="mt-3 text-sm text-gray-500">
            Your username will be: <span className="font-medium text-black">{formData.username}{usernameSuffix}</span>
          </p>
        )}
      </div>
    </div>
  );
}

function Step3({ formData, setFormData }: any) {
  const strength = formData.password?.length >= 8 ? 'Strong' : formData.password?.length >= 6 ? 'Medium' : 'Weak';
  const strengthColor = strength === 'Strong' ? 'bg-green-500' : strength === 'Medium' ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-semibold text-black mb-3">Create your password</h2>
        <p className="text-gray-500">Must be at least 6 characters</p>
      </div>

      <div className="mt-8">
        <input
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="Enter password"
          className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-black transition-colors text-lg"
        />
        {formData.password && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">Password strength</span>
              <span className={`text-sm font-medium ${strength === 'Strong' ? 'text-green-500' : strength === 'Medium' ? 'text-yellow-500' : 'text-red-500'}`}>
                {strength}
              </span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${strengthColor} transition-all duration-300`}
                style={{ width: `${Math.min((formData.password.length / 12) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Step4({ formData, setFormData, verificationMethod, setVerificationMethod }: any) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-semibold text-black mb-3">Contact verification</h2>
        <p className="text-gray-500">Choose how we can reach you</p>
      </div>

      <div className="mt-8 space-y-4">
        <div
          className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
            verificationMethod === 'email' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => setVerificationMethod('email')}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              verificationMethod === 'email' ? 'border-black' : 'border-gray-300'
            }`}>
              {verificationMethod === 'email' && <div className="w-3 h-3 rounded-full bg-black" />}
            </div>
            <span className="font-medium">Email address</span>
          </div>
          {verificationMethod === 'email' && (
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black transition-colors"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>

        <div
          className={`p-6 rounded-2xl border-2 transition-all cursor-pointer ${
            verificationMethod === 'phone' ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'
          }`}
          onClick={() => setVerificationMethod('phone')}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              verificationMethod === 'phone' ? 'border-black' : 'border-gray-300'
            }`}>
              {verificationMethod === 'phone' && <div className="w-3 h-3 rounded-full bg-black" />}
            </div>
            <span className="font-medium">Phone number</span>
          </div>
          {verificationMethod === 'phone' && (
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (555) 000-0000"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-black transition-colors"
              onClick={(e) => e.stopPropagation()}
            />
          )}
        </div>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => {
              setVerificationMethod('oauth');
              console.log('TODO: Google OAuth');
            }}
            className="flex-1 py-4 rounded-2xl border-2 border-gray-200 hover:border-black transition-colors flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span>Google</span>
          </button>
          <button
            onClick={() => {
              setVerificationMethod('oauth');
              console.log('TODO: GitHub OAuth');
            }}
            className="flex-1 py-4 rounded-2xl border-2 border-gray-200 hover:border-black transition-colors flex items-center justify-center gap-3"
          >
            <Github className="w-5 h-5" />
            <span>GitHub</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Step5({ formData, setFormData }: any) {
  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map(s => s.trim()).filter(s => s);
    setFormData({ ...formData, skills });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-semibold text-black mb-3">Set your profile</h2>
        <p className="text-gray-500">Help others get to know you (optional)</p>
      </div>

      <div className="mt-8 space-y-6">
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
              <Upload className="w-8 h-8 text-gray-400" />
            </div>
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-900 transition-colors">
              +
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            placeholder="Tell us about yourself..."
            rows={4}
            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-black transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="e.g. San Francisco, CA"
            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-black transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
          <input
            type="text"
            value={formData.skills?.join(', ') || ''}
            onChange={handleSkillsChange}
            placeholder="e.g. React, TypeScript, Node.js"
            className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:border-black transition-colors"
          />
          <p className="mt-2 text-sm text-gray-500">Separate skills with commas</p>
        </div>
      </div>
    </div>
  );
}

function Step6({ formData, setFormData }: any) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h2 className="text-3xl font-semibold text-black mb-3">Final requirements</h2>
        <p className="text-gray-500">Complete your registration</p>
      </div>

      <div className="mt-8 space-y-4">
        <label className="flex items-start gap-4 p-6 rounded-2xl border-2 border-gray-200 cursor-pointer hover:border-gray-300 transition-colors">
          <input
            type="checkbox"
            checked={formData.joined_group}
            onChange={(e) => setFormData({ ...formData, joined_group: e.target.checked })}
            className="w-5 h-5 mt-1 rounded border-gray-300 text-black focus:ring-black"
          />
          <div>
            <div className="font-medium text-black mb-1">
              Join our community group <span className="text-red-500">*</span>
            </div>
            <p className="text-sm text-gray-500">
              Stay connected with other members and receive important updates
            </p>
          </div>
        </label>

        <label className="flex items-start gap-4 p-6 rounded-2xl border-2 border-gray-200 cursor-pointer hover:border-gray-300 transition-colors">
          <input
            type="checkbox"
            checked={formData.added_friends}
            onChange={(e) => setFormData({ ...formData, added_friends: e.target.checked })}
            className="w-5 h-5 mt-1 rounded border-gray-300 text-black focus:ring-black"
          />
          <div>
            <div className="font-medium text-black mb-1">Add recommended connections</div>
            <p className="text-sm text-gray-500">
              We'll help you connect with people in your field (optional)
            </p>
          </div>
        </label>

        {!formData.joined_group && (
          <div className="text-amber-600 text-sm bg-amber-50 p-4 rounded-xl">
            You must join the community group to complete registration
          </div>
        )}
      </div>
    </div>
  );
}
