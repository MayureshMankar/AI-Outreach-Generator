import React from 'react';

const baseInputStyles = "block w-full bg-gray-800 border border-gray-700 rounded-md py-2.5 px-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-200 shadow-sm";

interface FormLabelProps {
    htmlFor: string;
    children: React.ReactNode;
}

export const FormLabel: React.FC<FormLabelProps> = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-400 mb-1.5">{children}</label>
);

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
export const FormInput: React.FC<InputProps> = (props) => (
    <input {...props} className={`${baseInputStyles} ${props.className || ''}`} />
);

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;
export const FormTextarea: React.FC<TextareaProps> = (props) => (
    <textarea {...props} rows={3} className={`${baseInputStyles} ${props.className || ''}`} />
);

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;
export const FormSelect: React.FC<SelectProps> = ({ children, ...props }) => (
    <select {...props} className={`${baseInputStyles} appearance-none bg-no-repeat bg-right-4 bg-center bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%239ca3af%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M10%2012.586l-4.293-4.293a1%201%00011.414-1.414L10%209.758l3.879-3.879a1%201%00011.414%201.414L10%2012.586z%22%20clip-rule%3D%22evenodd%22/%3E%3C/svg%3E')] ${props.className || ''}`}>
        {children}
    </select>
);

interface FormCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export const FormCheckbox: React.FC<FormCheckboxProps> = ({ label, ...props }) => (
    <div className="relative flex items-start">
        <div className="flex h-6 items-center">
            <input
                {...props}
                type="checkbox"
                className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-sky-500 focus:ring-sky-600"
            />
        </div>
        <div className="ml-3 text-sm leading-6">
            <label htmlFor={props.id} className="font-medium text-gray-300">
                {label}
            </label>
        </div>
    </div>
);