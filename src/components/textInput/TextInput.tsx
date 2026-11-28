import styles from './TextInput.module.css';

type TextInputProps = {
  value: string;
  placeholder?: string;
  type?: 'text' | 'color' | 'number';
  onChange?: (value: string) => void;
  className?: string;
};

function TextInput({
  value,
  placeholder,
  type = 'text',
  onChange,
  className,
}: TextInputProps) {
  const classNames = [styles.input, className].filter(Boolean).join(' ');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange?.(e.target.value);
  }

  return (
    <input
      className={classNames}
      value={value}
      placeholder={placeholder}
      type={type}
      onChange={handleChange}
    />
  );
}

export { TextInput };