import Icon from "../common/Icon";
import ThemeToggle from "../common/ThemeToggle";
import type { WidgetId } from "../widgets/widgetRegistry";
import FooterDateTime from "./FooterDateTime";
import WidgetPicker from "./WidgetPicker";

type FooterProps = {
    activeWidget: WidgetId | null;
    onWidgetChange: (widget: WidgetId) => void;
};

export default function Footer({ activeWidget, onWidgetChange }: FooterProps) {
    return (
        <footer className="site-footer app-footer">
            <FooterDateTime />
            <div className="footer-right">
                <WidgetPicker activeWidget={activeWidget} onWidgetChange={onWidgetChange} />

                <ThemeToggle />

                <div className="footer-divider-vertical" aria-hidden="true" />

                <div className="social-icons">
                    <a href="https://github.com/KooshaMajl" target="_blank" rel="noopener" aria-label="GitHub">
                        <Icon name="github" />
                    </a>
                    <a href="https://www.linkedin.com/in/koosha-majlessi-3b609038b" target="_blank" rel="noopener" aria-label="LinkedIn">
                        <Icon name="linkedin" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
