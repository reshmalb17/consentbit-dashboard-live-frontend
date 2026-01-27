import styles from "./StarBorder.module.css";

type StarBorderProps = {
  as?: React.ElementType;
  className?: string;
  color?: string;
  speed?: string;
  thickness?: number;
  children: React.ReactNode;
} & React.ComponentPropsWithoutRef<"button">;

const StarBorder = ({
  as: Component = "button",
  className = "",
  color = "white",
  speed = "6s",
  thickness = 1,
  children,
  ...rest
}: StarBorderProps) => {
  return (
    <Component
      className={`${styles.container} ${className}`}
      style={{
        padding: `${thickness}px`,
        ...(rest.style || {}),
      }}
      {...rest}
    >
      {/* 🔒 MASK LAYER (new, but invisible) */}
      <div className={styles.borderMask}>
        {/* ORIGINAL ELEMENTS — UNCHANGED */}
        <div
          className={styles.borderBottom}
          style={{
            background: `radial-gradient(circle, ${color}, transparent 10%)`,
            animationDuration: speed,
          }}
        />

        <div
          className={styles.borderTop}
          style={{
            background: `radial-gradient(circle, ${color}, transparent 10%)`,
            animationDuration: speed,
          }}
        />
      </div>

      {/* ORIGINAL CONTENT */}
      <div className={styles.inner}>{children}</div>
    </Component>
  );
};

export default StarBorder;
