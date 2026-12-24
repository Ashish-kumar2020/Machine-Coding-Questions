
type Toast = {
  id: number;
  description: string;
  variant: string;
};

type BUTTON_PROP = {
 
  item: Toast;
  onClick?: (description: string, variant: string, id: number) => void;
};

const Button = ({ onClick,item }: BUTTON_PROP) => {
  return (
    <button key={item.id} className={`button-container toast-${item.variant}`} onClick={() => onClick?.(item.description, item.variant, item.id)}>
      {item.variant}
    </button>
  );
};

export default Button;
