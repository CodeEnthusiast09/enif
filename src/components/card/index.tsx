import clsx from "clsx";
import { CardProps } from "./types";
import { CardHeader } from "./card-header";

export const Card = ({
  title,
  description,
  className,
  children,
  py = "py-8",
  icon,
  image,
  imageAlt,
}: CardProps) => {
  return (
    <div
      className={clsx(
        "bg-white  rounded-xl border border-slate-200 px-[32px] transition-all duration-300 hover:border-primary-100/20",
        className,
        py,
      )}
    >
      {(title || description || icon || image) && (
        <CardHeader
          title={title}
          description={description}
          icon={icon}
          image={image}
          imageAlt={imageAlt}
        />
      )}
      {children}
    </div>
  );
};
