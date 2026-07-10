import type { InputHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react';

interface BaseProps {
  id: string;
  label: string;
  icon: ReactNode;
}

type FieldAsInput = BaseProps & InputHTMLAttributes<HTMLInputElement> & { as?: 'input' };
type FieldAsTextarea = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { as: 'textarea' };

const fieldClasses =
  'block w-full rounded-sm border border-ink-line bg-ink py-3 pl-11 pr-4 text-paper placeholder-paper-muted focus:border-signal focus:outline-none';

export default function FormField(props: FieldAsInput | FieldAsTextarea) {
  const { id, label, icon, as, ...rest } = props;
  const iconPosition = as === 'textarea' ? 'top-3' : 'top-1/2 -translate-y-1/2';

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-paper-muted">
        {label}
      </label>
      <div className="relative">
        <span className={`pointer-events-none absolute left-3 ${iconPosition} text-paper-muted`}>
          {icon}
        </span>
        {as === 'textarea' ? (
          <textarea
            id={id}
            className={fieldClasses}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input id={id} className={fieldClasses} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
        )}
      </div>
    </div>
  );
}
