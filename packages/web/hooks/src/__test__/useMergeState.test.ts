import { describe, expect, it } from "vitest";
import { reactive, ref } from "vue";
import { useMergeState } from "../useMergeState";

describe("useMergeState", () => {
  it("should return the default value when no props.value is provided", () => {
    const defaultValue = "default";
    const [mergeValue] = useMergeState(defaultValue, { value: undefined });
    expect(mergeValue.value).toBe(defaultValue);
  });

  it("should return the value from props when props.value is provided", () => {
    const propsValue = "propsValue";
    const [mergeValue] = useMergeState("default", { value: propsValue });
    expect(mergeValue.value).toBe(propsValue);
  });

  it("should update mergeValue when a ref passed as props.value changes", () => {
    const value = ref("propsValue1");
    const [mergeValue] = useMergeState("default", { value });
    expect(mergeValue.value).toBe("propsValue1");
    value.value = "propsValue2";
    expect(mergeValue.value).toBe("propsValue2");
  });

  it("should update mergeValue when reactive props change", () => {
    const props = reactive({ value: "propsValue1" });
    const [mergeValue] = useMergeState("default", props);
    props.value = "propsValue2";
    expect(mergeValue.value).toBe("propsValue2");
  });

  it("should set localValue and mergeValue to undefined when props.value is undefined and _setLocalValue is called with undefined", () => {
    const defaultValue = "default";
    const [mergeValue, setLocalValue, localValue] = useMergeState(defaultValue, { value: undefined });
    setLocalValue(undefined);
    expect(localValue.value).toBeUndefined();
    expect(mergeValue.value).toBeUndefined();
  });
});
