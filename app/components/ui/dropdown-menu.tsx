import * as React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Check } from 'lucide-react';

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuContent = DropdownMenuPrimitive.Content;
const DropdownMenuItem = DropdownMenuPrimitive.Item;
const DropdownMenuCheckboxGroup = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<'div'> & { value: string[]; onValueChange: (value: string[]) => void }
>(({
  value,
  onValueChange,
  children,
  ...props
}, ref) => {
  const handleChange = (checkboxValue: string) => {
    onValueChange(prev =>
      prev.includes(checkboxValue)
        ? prev.filter((v) => v !== checkboxValue)
        : [...prev, checkboxValue]
    );
  };

  return React.Children.map(children, (child) => {
    if (
      React.isValidElement(child) &&
      child.type === DropdownMenuItem
    ) {
      return React.cloneElement(child, {
        checked: value.includes(child.props.value),
        onCheckChange: () => handleChange(child.props.value),
        ...child.props,
      });
    }
    return child;
  });
});
DropdownMenuCheckboxGroup.displayName = 'DropdownMenuCheckboxGroup';

const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & { value: string }
>(({ value, ...props }, ref) => (
  <DropdownMenuPrimitive.Item
    ref={ref}
    {...props}
    value={value}
  >
    <span className="flex items-center space-x-2 w-full">
      <span className="h-4 w-4 shrink-0">
        {Check}
      </span>
      <span className="flex-1">{props.children}</span>
    </span>
  </DropdownMenuPrimitive.Item>
));
DropdownMenuCheckboxItem.displayName = 'DropdownMenuCheckboxItem';

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxGroup,
  DropdownMenuCheckboxItem,
};