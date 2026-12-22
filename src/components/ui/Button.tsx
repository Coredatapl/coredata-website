interface ButtonProps {
  label: string;
  type: "button" | "submit" | "reset";
  icon?: string;
  iconLeft?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export default function Button({
  label,
  type,
  icon,
  iconLeft = false,
  disabled = false,
  onClick,
}: ButtonProps) {
  function renderIcon() {
    if (!icon) return null;
    return (
      <i
        className={`fi ${icon} inline-block align-middle my-auto mt-1 ${iconLeft && "mr-2"} ${iconLeft ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"} transition-transform duration-300 ease-in-out`}
      ></i>
    );
  }
  function handleClick() {
    if (disabled) return;

    if (onClick) {
      onClick();
    }
  }

  return (
    <button
      className={`group mr-1 px-5 py-3 text-sm ${disabled ? "bg-brand-violet/70" : "bg-brand-violet"} text-white tracking-widest rounded-xl shadow-lg shadow-neutral-300 cursor-pointer transition-all duration-300 ease-in-out hover:bg-indigo-600 hover:shadow-xl hover:shadow-brand-violet/50 hover:-translate-y-1 active:bg-indigo-700 active:translate-y-0`}
      onClick={handleClick}
      type={type}
      disabled={disabled ?? false}
    >
      {iconLeft && renderIcon()}
      {label} {!iconLeft && renderIcon()}
    </button>
  );
}
