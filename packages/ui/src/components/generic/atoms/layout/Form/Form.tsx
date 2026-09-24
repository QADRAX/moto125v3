import { cn } from "../../../../../utils/cn.js";
import type { FormProps } from "./Form.type.js";

/** Semantic `<form>` landmark. Prefer over Stack component="form". */
export function Form({
  children,
  className,
  action,
  method,
  onSubmit,
  role,
}: FormProps) {
  return (
    <form
      className={cn(className)}
      action={action}
      method={method}
      onSubmit={onSubmit}
      role={role}
    >
      {children}
    </form>
  );
}
