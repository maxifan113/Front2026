import styles from './Button.module.css';

type ButtonProps = {
  text: string;
  onClick: () => void;
  className?: string
  disabled?: boolean
};

function Button({text, onClick, className, disabled}: ButtonProps) {

  const classNames = [styles.button, className].filter(Boolean).join(' ');

  return (
    <button type="button" className={classNames} onClick={onClick} disabled={disabled}>
      {text}
    </button>
  );
}

export { Button };