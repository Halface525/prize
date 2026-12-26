// 与浏览器图标和分享卡共用 public/mark.svg。
export function Mark({ size = 30, className = "" }) {
  return (
    <img
      src={import.meta.env.BASE_URL + "mark.svg"}
      width={size}
      height={size}
      alt=""
      className={className}
    />
  );
}
