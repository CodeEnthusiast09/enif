import Image from "next/image";
import { CardHeaderProps } from "./types";

export const CardHeader = ({
  title,
  description,
  icon,
  image,
  imageAlt,
}: CardHeaderProps) => {
  return (
    <div className="space-y-4">
      {/* Icon or Image */}
      {(icon || image) && (
        <div className="w-12 h-12 relative flex items-center justify-center flex-shrink-0">
          {image ? (
            <Image
              src={image}
              alt={imageAlt || ""}
              width={48}
              height={48}
              className="object-contain"
            />
          ) : (
            icon
          )}
        </div>
      )}

      {/* Title and Description */}
      <div className="space-y-2">
        {title && (
          <h3 className="font-bold text-lg text-secondary-300 pt-3">{title}</h3>
        )}
        {description && (
          <p className="text-base leading-relaxed text-secondary-400 pt-3">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
