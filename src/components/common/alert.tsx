import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/icons/CloseIcon";

interface AlertProps {
  message: string | null;
  closable: boolean;
  variant: string | null;
  className: string;
  onClose: () => void;
}

interface variantClassesProps {
  info: string;
  warning: string;
  error: string;
  success: string;
  [key: string]: string;
}

const variantClasses: variantClassesProps = {
  info: "bg-blue-100 text-blue-600",
  warning: "bg-yellow-100 text-yellow-600",
  error: "bg-rose-500 text-white",
  success: "bg-green-600 text-white",
};

const Alert: React.FC<AlertProps> = ({
  message,
  closable = false,
  variant = "info",
  className,
  onClose,
}) => {
  if (!message) return null;
  return (
    <div
      className={cn(
        "relative flex items-center justify-between rounded px-5 py-4 shadow-sm",
        variantClasses[variant!],
        className
      )}
      role="alert"
    >
      <p className="mr-4 text-sm">{message}</p>
      {closable && (
        <button
          data-dismiss="alert"
          aria-label="Close"
          onClick={onClose}
          title="close alert"
          className={`absolute right-2 top-1/2 -mr-0.5 -mt-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-200  focus:bg-gray-300 focus:bg-opacity-25 focus:outline-none `}
        >
          <span aria-hidden="true">
            <CloseIcon className="text-xl lg:text-2xl" color="#ffffff" />
          </span>
        </button>
      )}
    </div>
  );
};

export default Alert;
