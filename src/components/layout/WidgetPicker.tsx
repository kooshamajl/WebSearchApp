import { useId, type MouseEvent, type PointerEvent } from "react";
import { useDropdown } from "../../hooks/useDropdown";
import Button from "../common/Button";
import { WIDGET_IDS, WIDGETS, type WidgetId } from "../widgets/widgetRegistry";

type WidgetPickerProps = {
    activeWidget: WidgetId | null;
    onWidgetChange: (widget: WidgetId) => void;
};

export default function WidgetPicker({ activeWidget, onWidgetChange }: WidgetPickerProps) {
    const menuId = useId();
    const { isOpen, close, trigger, toggle, openOnHover, disclosureProps } = useDropdown();

    function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
        if (event.pointerType !== "mouse") return;
        const focused = document.activeElement;
        if (event.currentTarget.contains(focused)) {
            if (focused?.matches(":focus-visible")) return;
            trigger.current?.focus();
        }
        close();
    }

    function chooseWidget(id: WidgetId, event: MouseEvent<HTMLButtonElement>) {
        onWidgetChange(id);
        const pointer = event.nativeEvent;
        if (pointer instanceof window.PointerEvent && pointer.pointerType === "mouse") return;
        close();
        trigger.current?.focus();
    }

    return (
        <div className={`widget-dropdown app-widget-dropdown${isOpen ? " open" : ""}`}
            {...disclosureProps} onPointerLeave={handlePointerLeave}>
            <Button ref={trigger} className="widget-label" aria-expanded={isOpen} icon="layer-group"
                aria-controls={menuId} onClick={toggle} onPointerEnter={openOnHover}>Widgets</Button>

            <div className="widget-options" id={menuId} inert={!isOpen}>
                {WIDGET_IDS.map((id) => (
                    <button key={id} type="button" className={id === activeWidget ? "active-widget" : undefined}
                        aria-pressed={id === activeWidget} aria-controls="widget-container"
                        onClick={(event) => chooseWidget(id, event)}>
                        {WIDGETS[id].label}
                    </button>
                ))}
            </div>
        </div>
    );
}
