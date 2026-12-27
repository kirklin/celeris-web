import type { Directive } from "vue";

const DURATION = 400;

const disabledElements = new WeakSet<HTMLElement>();

/**
 * Grow a circle from the point that was pressed until it covers the element, then fade it out
 * 从按下的位置扩散出一个圆，覆盖整个元素后淡出
 */
function handlePointerDown(this: HTMLElement, { clientX, clientY }: PointerEvent) {
  if (disabledElements.has(this)) {
    return;
  }
  const { left, top, width, height } = this.getBoundingClientRect();
  const [x, y] = [clientX - left, clientY - top];
  const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));

  // The container clips the circle to the rounded corners of the element
  // 容器按元素的圆角裁剪波纹
  const container = document.createElement("span");
  Object.assign(container.style, { position: "absolute", inset: "0", overflow: "hidden", borderRadius: "inherit", pointerEvents: "none" });
  const circle = document.createElement("span");
  Object.assign(circle.style, {
    position: "absolute",
    left: `${x - radius}px`,
    top: `${y - radius}px`,
    width: `${radius * 2}px`,
    height: `${radius * 2}px`,
    borderRadius: "50%",
    backgroundColor: "currentColor",
  });
  container.append(circle);

  // The ripple is positioned against the element, which therefore cannot stay static
  // 波纹相对元素定位，元素不能是 static
  if (getComputedStyle(this).position === "static") {
    this.style.position = "relative";
  }
  this.append(container);

  circle.animate([{ transform: "scale(0)" }, { transform: "scale(1)" }], { duration: DURATION, easing: "cubic-bezier(0.33, 1, 0.68, 1)" });
  circle.animate([{ opacity: 0.16 }, { opacity: 0 }], { duration: DURATION * 1.5, fill: "forwards" })
    .finished
    .finally(() => container.remove());
}

function setDisabled(el: HTMLElement, value: boolean | undefined) {
  value === false ? disabledElements.add(el) : disabledElements.delete(el);
}

/**
 * Shows a ripple where the element is pressed. Pass `false` to switch it off.
 * 在按下的位置显示涟漪效果，传入 `false` 可关闭。
 * @example v-ripple
 * @example v-ripple="isEnabled"
 */
export const vRipple: Directive<HTMLElement, boolean | undefined> = {
  mounted(el, { value }) {
    setDisabled(el, value);
    el.addEventListener("pointerdown", handlePointerDown);
  },
  updated(el, { value }) {
    setDisabled(el, value);
  },
  beforeUnmount(el) {
    el.removeEventListener("pointerdown", handlePointerDown);
  },
};
