import type {
    ComponentPropsWithoutRef,
    ElementType,
    ReactNode,
  } from "react";
  
  export type ContainerSize =
    | "narrow"
    | "default"
    | "wide"
    | "full";
  
  interface ContainerBaseProps {
    children: ReactNode;
    size?: ContainerSize;
    as?: ElementType;
    className?: string;
  }
  
  type ContainerProps<T extends ElementType = "div"> =
    ContainerBaseProps &
      Omit<
        ComponentPropsWithoutRef<T>,
        keyof ContainerBaseProps
      >;
  
  const sizeClasses: Record<ContainerSize, string> = {
    narrow: "max-w-3xl",
    default: "max-w-6xl",
    wide: "max-w-7xl",
    full: "max-w-none",
  };
  
  function mergeClasses(
    ...classes: Array<string | undefined | false>
  ): string {
    return classes.filter(Boolean).join(" ");
  }
  
  export function Container<T extends ElementType = "div">({
    children,
    size = "default",
    as,
    className,
    ...props
  }: ContainerProps<T>) {
    const Component = as ?? "div";
  
    return (
      <Component
        className={mergeClasses(
          "mx-auto w-full px-4 sm:px-6 lg:px-8",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }