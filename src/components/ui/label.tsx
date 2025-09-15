// src/components/ui/label.tsx
import * as React from "react";

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  htmlFor: string;
}

export const Label = ({ children, htmlFor, ...props }: LabelProps) => (
  <label
    htmlFor={htmlFor}
    {...props}
    className="block text-sm font-medium text-gray-700"
  >
    {children}
  </label>
);
