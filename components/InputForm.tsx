import React, { useState, useMemo, useEffect } from 'react';
import { type FormData, Tone, Field } from '../types';
import { FormLabel, FormInput, FormTextarea, FormSelect, FormCheckbox } from './FormControls';

interface InputFormProps {
  onGenerate: (formData: FormData) => void;
  isLoading: boolean;
}

const USER_PROFILE_KEY = 'outreachGeneratorProfile';

const initialFormData: FormData = {
  name: '',
  field: Field.WEB_DEVELOPMENT,
  experienceSummary: '',
  links: '',
  tone: Tone.FRIENDLY,
  companyNames: '',
  recruiterName: '',
  role: '',
  autoResearch: true,
  techStack: '',
  projectLink: '',
  aiSkills: '',
  researchLink: '',
  designTools: '',
  designPortfolio: '',
  marketingSpecialization: '',
  campaignExample: '',
  pmSkills: '',
  admiredProduct: '',
  otherField: '',
};

const getUserProfile = (): Partial<FormData> => {
    try {
        const saved = window.localStorage.getItem(USER_PROFILE_KEY);
        return saved ? JSON.parse(saved) : {};
    } catch (e) {
        console.error("Failed to parse user profile from localStorage", e);
        return {};
    }
}

export const InputForm: React.FC<InputFormProps> = ({ onGenerate, isLoading }) => {
  const [formData, setFormData] = useState<FormData>({
      ...initialFormData,
      ...getUserProfile()
  });

  // Save user-specific details to localStorage whenever they change
  useEffect(() => {
    const profileData: Partial<FormData> = {
        name: formData.name,
        field: formData.field,
        experienceSummary: formData.experienceSummary,
        links: formData.links,
        tone: formData.tone,
        techStack: formData.techStack,
        projectLink: formData.projectLink,
        aiSkills: formData.aiSkills,
        researchLink: formData.researchLink,
        designTools: formData.designTools,
        designPortfolio: formData.designPortfolio,
        marketingSpecialization: formData.marketingSpecialization,
        campaignExample: formData.campaignExample,
        pmSkills: formData.pmSkills,
        admiredProduct: formData.admiredProduct,
        otherField: formData.otherField,
    };
    window.localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profileData));
  }, [formData]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    
    setFormData(prev => ({ 
        ...prev, 
        [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value 
    }));
  };

  const handleReset = () => {
    setFormData(initialFormData);
    window.localStorage.removeItem(USER_PROFILE_KEY);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };
  
  const fieldSpecificInputs = useMemo(() => {
    switch (formData.field) {
      case Field.WEB_DEVELOPMENT:
        return (
          <>
            <div>
              <FormLabel htmlFor="techStack">Tech Stack / Key Languages</FormLabel>
              <FormInput id="techStack" name="techStack" value={formData.techStack} onChange={handleChange} placeholder="e.g. React, Node.js, Python" />
            </div>
            <div>
              <FormLabel htmlFor="projectLink">Featured Project Link (Optional)</FormLabel>
              <FormInput id="projectLink" name="projectLink" value={formData.projectLink} onChange={handleChange} placeholder="https://github.com/user/project" />
            </div>
          </>
        );
      case Field.AI_ML:
        return (
          <>
            <div>
              <FormLabel htmlFor="aiSkills">Key AI/ML Skills</FormLabel>
              <FormInput id="aiSkills" name="aiSkills" value={formData.aiSkills} onChange={handleChange} placeholder="e.g. PyTorch, TensorFlow, Scikit-learn" />
            </div>
            <div>
              <FormLabel htmlFor="researchLink">Relevant Research/Project (Optional)</FormLabel>
              <FormInput id="researchLink" name="researchLink" value={formData.researchLink} onChange={handleChange} placeholder="Link to paper or project" />
            </div>
          </>
        );
      case Field.UI_UX:
        return (
            <>
              <div>
                <FormLabel htmlFor="designTools">Design Tools</FormLabel>
                <FormInput id="designTools" name="designTools" value={formData.designTools} onChange={handleChange} placeholder="e.g. Figma, Sketch, Adobe XD" />
              </div>
              <div>
                <FormLabel htmlFor="designPortfolio">Behance/Dribbble Link (Optional)</FormLabel>
                <FormInput id="designPortfolio" name="designPortfolio" value={formData.designPortfolio} onChange={handleChange} placeholder="https://dribbble.com/..." />
              </div>
            </>
          );
      case Field.DIGITAL_MARKETING:
          return (
            <>
              <div>
                <FormLabel htmlFor="marketingSpecialization">Marketing Specializations</FormLabel>
                <FormInput id="marketingSpecialization" name="marketingSpecialization" value={formData.marketingSpecialization} onChange={handleChange} placeholder="e.g. SEO, SEM, Content Marketing" />
              </div>
              <div>
                <FormLabel htmlFor="campaignExample">Successful Campaign Example (Optional)</FormLabel>
                <FormTextarea id="campaignExample" name="campaignExample" value={formData.campaignExample} onChange={handleChange} placeholder="Briefly describe a successful campaign..." />
              </div>
            </>
          );
      case Field.PRODUCT_MANAGEMENT:
          return (
            <>
              <div>
                <FormLabel htmlFor="pmSkills">Key PM Skills</FormLabel>
                <FormInput id="pmSkills" name="pmSkills" value={formData.pmSkills} onChange={handleChange} placeholder="e.g. Roadmapping, Agile, User Research" />
              </div>
              <div>
                <FormLabel htmlFor="admiredProduct">A Product You Admire & Why (Optional)</FormLabel>
                <FormTextarea id="admiredProduct" name="admiredProduct" value={formData.admiredProduct} onChange={handleChange} placeholder="I admire [Product] because..." />
              </div>
            </>
          );
      case Field.OTHER:
          return (
              <div>
                  <FormLabel htmlFor="otherField">Please specify your field</FormLabel>
                  <FormInput id="otherField" name="otherField" value={formData.otherField} onChange={handleChange} placeholder="e.g. Data Science" required />
              </div>
          );
      default:
        return null;
    }
  }, [formData, handleChange]);

  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-800">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-sky-400 border-b border-gray-700 pb-3">Your Details</h2>
          <p className="text-xs text-gray-500 -mt-2">Your details are saved in your browser for next time.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <FormLabel htmlFor="name">Your Name</FormLabel>
              <FormInput id="name" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Alex Doe" required />
            </div>
            <div>
              <FormLabel htmlFor="field">Your Field</FormLabel>
               <FormSelect id="field" name="field" value={formData.field} onChange={handleChange}>
                {Object.values(Field).map(fieldValue => (
                    <option key={fieldValue} value={fieldValue}>{fieldValue}</option>
                ))}
              </FormSelect>
            </div>
          </div>
           {fieldSpecificInputs && <div className="space-y-4 pt-4 border-t border-gray-800">{fieldSpecificInputs}</div>}
          <div>
            <FormLabel htmlFor="experienceSummary">Experience Summary (2-3 lines)</FormLabel>
            <FormTextarea id="experienceSummary" name="experienceSummary" value={formData.experienceSummary} onChange={handleChange} placeholder="Your key skills, projects, or achievements..." required />
          </div>
           <div>
            <FormLabel htmlFor="links">Portfolio / GitHub / LinkedIn</FormLabel>
            <FormInput id="links" name="links" value={formData.links} onChange={handleChange} placeholder="https://..." required />
          </div>
          <div>
            <FormLabel htmlFor="tone">Message Tone</FormLabel>
            <FormSelect id="tone" name="tone" value={formData.tone} onChange={handleChange}>
                {Object.values(Tone).map(toneValue => (
                    <option key={toneValue} value={toneValue}>{toneValue}</option>
                ))}
            </FormSelect>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-gray-700">
           <h2 className="text-xl font-bold text-sky-400 border-b border-gray-700 pb-3">Company Details</h2>
            <div>
              <FormLabel htmlFor="companyNames">Company Name(s)</FormLabel>
               <FormInput id="companyNames" name="companyNames" value={formData.companyNames} onChange={handleChange} placeholder="e.g. Acme Inc, Innovate Corp" required />
               <p className="text-xs text-gray-500 mt-1.5">Separate multiple companies with a comma.</p>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <FormLabel htmlFor="recruiterName">Recruiter/HR Name (Optional)</FormLabel>
                  <FormInput id="recruiterName" name="recruiterName" value={formData.recruiterName} onChange={handleChange} placeholder="e.g. Jane Smith" />
                </div>
                <div>
                  <FormLabel htmlFor="role">Role You're Interested In</FormLabel>
                  <FormInput id="role" name="role" value={formData.role} onChange={handleChange} placeholder="e.g. Frontend Internship" required />
                </div>
            </div>
            <div>
                <FormCheckbox
                    id="autoResearch"
                    name="autoResearch"
                    checked={formData.autoResearch}
                    onChange={handleChange}
                    label="✨ Automatically find a recent talking point"
                />
                <p className="text-xs text-gray-500 mt-1">Uses AI to find recent news or blog posts for a powerful, personalized hook.</p>
            </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-700">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full flex justify-center items-center bg-sky-500 hover:bg-sky-600 disabled:bg-sky-800 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75 shadow-lg"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : '✨ Generate Messages'}
            </button>
            <button 
              type="button" 
              onClick={handleReset}
              disabled={isLoading}
              className="w-full sm:w-auto px-6 py-3 bg-gray-700 hover:bg-gray-600 disabled:opacity-50 text-gray-200 font-bold rounded-lg transition-colors duration-300"
            >
              Reset
            </button>
        </div>
      </form>
    </div>
  );
};