import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { aurora, type AuroraTone } from "./auroraBus";

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon: ReactNode;
  error?: string;
  right?: ReactNode;
  labelRight?: ReactNode;
  // Which part of the aurora answers this field while someone types in it.
  tone?: Extract<AuroraTone, "name" | "email" | "password">;
};

const AuthField = forwardRef<HTMLInputElement, AuthFieldProps>(
  ({ label, icon, error, right, labelRight, id, tone = "email", onKeyDown, onFocus, onBlur, ...rest }, ref) => (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {labelRight}
      </div>

      <div className="field" data-invalid={!!error}>
        <span className="field-icon">{icon}</span>
        <input
          id={id}
          ref={ref}
          aria-invalid={!!error}
          onKeyDown={(event) => {
            // Ignore modifier and navigation keys: the sky should answer letters,
            // not Shift or Tab.
            if (event.key.length === 1) aurora.emit(tone);
            onKeyDown?.(event);
          }}
          onFocus={(event) => {
            aurora.emit("focus");
            onFocus?.(event);
          }}
          onBlur={(event) => {
            aurora.emit("blur");
            onBlur?.(event);
          }}
          {...rest}
        />
        {right}
      </div>

      {error && (
        <p role="alert" className="mt-1.5 text-xs text-[var(--like)]">
          {error}
        </p>
      )}
    </div>
  ),
);

AuthField.displayName = "AuthField";
export default AuthField;
