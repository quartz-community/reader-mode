import type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
} from "@quartz-community/types";
import { classNames } from "../util/lang";
import { i18n } from "../i18n";
// @ts-expect-error - inline script import handled by Quartz bundler
import readerModeScript from "./scripts/readermode.inline.ts";
import styles from "./styles/readermode.scss";

// The icons' drawings: rendered inline, and declared in ReaderMode.icons so that Quartz
// 5.6+ can serve them from one shared icon file instead.
const readerIcon = (
  <>
    <g transform="translate(-1.8, -1.8) scale(1.15, 1.2)">
      <path d="M8.99 2.5c1.148 0 2.231.467 3.015 1.267.783-.8 1.866-1.267 3.015-1.267h3.735c.414 0 .75.336.75.75v.754h1.75c.38 0 .693.283.743.649l.007.102V20.25c0 .38-.282.693-.649.743l-.101.007h-18.5c-.38 0-.694-.282-.743-.648l-.007-.102V4.755c0-.38.282-.694.648-.744l.102-.006 1.749-.001V3.25c0-.38.283-.693.649-.743l.101-.007zM4.503 5.504h-1V19.5h7.444c-.497-.58-1.21-.941-1.98-.993l-.195-.007H5.254c-.38 0-.693-.282-.743-.648l-.007-.102zm15 12.246c0 .414-.335.75-.75.75h-3.518c-.845 0-1.637.372-2.175 1h7.444V5.504h-1zM18.007 3.999 15.02 4l-.194.007c-.837.06-1.6.503-2.071 1.205v12.565l.023-.017c.714-.488 1.567-.76 2.458-.76l2.77-.001V4.798l-.003-.043.003-.045zM8.989 4l-2.985-.001.002.756-.002.028v12.216l2.77.001c.802 0 1.572.22 2.239.62l.24.156V5.211c-.433-.647-1.117-1.075-1.878-1.184l-.192-.02z" />
    </g>
  </>
);

const ReaderMode: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => {
  const title = i18n(cfg?.locale ?? "en-US").components.readerMode.title;
  return (
    <button class={classNames(displayClass, "readermode")} aria-label={title}>
      <svg
        data-icon="reader-mode"
        xmlns="http://www.w3.org/2000/svg"
        class="readerIcon"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="0.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        width="64px"
        height="64px"
        viewBox="0 0 24 24"
        aria-label={title}
      >
        <title>{title}</title>
        {readerIcon}
      </svg>
    </button>
  );
};

ReaderMode.beforeDOMLoaded = readerModeScript;
ReaderMode.css = styles;
ReaderMode.icons = { "reader-mode": readerIcon };

export default (() => ReaderMode) satisfies QuartzComponentConstructor;
