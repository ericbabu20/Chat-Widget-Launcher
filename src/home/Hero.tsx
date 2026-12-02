import { ArrowRight } from "lucide-react";
import { type FormEvent, useId, useRef, useState } from "react";
import { HeroSnow } from "../HeroSnow";
import { HomeNav } from "./HomeNav";
import { formatPostcode, isValidUkPostcode } from "./postcode";
import { TRUSTPILOT_PAGE } from "./content";
import { Stars } from "./ui";

// The Christmas scenes behind the hero, from the "Xmas theme hero section" Figma design. There are three pictures,
// each with the tree in the right place for its screen: wide (1024px and up), upright tablet (744px to 1023px)
// and tall phone (under 744px). The Santa fox is a separate picture that stands next to the tree.
const SCENE_WIDE = "/assets/home/hero-xmas-wide.webp"; // 1671 x 941
const SCENE_TABLET = "/assets/home/hero-xmas-tablet.webp"; // 1086 x 1448
const SCENE_MOBILE = "/assets/home/hero-xmas-mobile.webp"; // 941 x 1672
const MASCOT = "/assets/home/hero-xmas-mascot.webp"; // 800 x 1202, see-through background
const LOGO_STACKED = "/assets/hero/logo-stacked.svg";
const AWARD_BADGE = "/assets/a1cbd.png";
const POSTCODE_INPUT_ID = "hero-postcode";

// The Trustpilot line is typed in, as it is in the Figma design. Update these when the real numbers change.
const TRUSTPILOT_SCORE = "4.8";
const TRUSTPILOT_REVIEW_COUNT = "54,949+";

/** Every "Get a quote" button on the page brings the visitor back to the postcode box. */
export function focusHeroPostcode() {
  const input = document.getElementById(POSTCODE_INPUT_ID);
  if (!input) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  input.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
  input.focus({ preventScroll: true });
}

type HeroProps = {
  /**
   * Called with a tidy, valid postcode (for example "SW1A 1AA") when the visitor presses "Get a quote".
   * The quote journey does not exist yet, so nothing is wired to this. Connect it here when it does.
   */
  onSubmitPostcode?: (postcode: string) => void;
};

/** A small map pin, drawn in the current text colour. */
function PinIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-4" fill="none" viewBox="0 0 16.2708 19.9375">
      <path
        d="M15.4688 8.13542C15.4688 13.6354 8.13542 19.1354 8.13542 19.1354C8.13542 19.1354 0.802083 13.6354 0.802083 8.13542C0.802083 6.1905 1.5747 4.32523 2.94997 2.94997C4.32523 1.5747 6.1905 0.802083 8.13542 0.802083C10.0803 0.802083 11.9456 1.5747 13.3209 2.94997C14.6961 4.32523 15.4688 6.1905 15.4688 8.13542Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.60417"
      />
      <path
        d="M6.30208 3.55208C6.30208 5.07087 5.07087 6.30208 3.55208 6.30208C2.0333 6.30208 0.802083 5.07087 0.802083 3.55208C0.802083 2.0333 2.0333 0.802083 3.55208 0.802083C5.07087 0.802083 6.30208 2.0333 6.30208 3.55208Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.60417"
        transform="translate(4.583 4.583)"
      />
    </svg>
  );
}

/**
 * The first screen: the Christmas scene fills the page behind the floating header, with the logo, headline,
 * award, postcode form and Trustpilot line on top. Reading order is headline, award, postcode form, Trustpilot.
 * The tree is part of the picture.
 */
export function Hero({ onSubmitPostcode }: HeroProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [postcode, setPostcode] = useState("");
  const [error, setError] = useState("");
  const errorId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!postcode.trim()) {
      setError("Enter your postcode.");
      inputRef.current?.focus();
      return;
    }
    if (!isValidUkPostcode(postcode)) {
      setError("Enter a full UK postcode, for example SW1A 1AA.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    onSubmitPostcode?.(formatPostcode(postcode));
  }

  return (
    <div>
      <HomeNav onGetQuote={focusHeroPostcode} />

      <section
        aria-labelledby="hero-heading"
        className="relative isolate flex min-h-svh w-full flex-col overflow-hidden bg-[#eceef9] px-4 pt-[93px] pb-[286px] min-[744px]:px-10 min-[744px]:pt-[135px] min-[744px]:pb-[395px] min-[1024px]:px-[72px] min-[1024px]:pt-[106px] min-[1024px]:pb-[246px] min-[1281px]:px-[clamp(3rem,9.6vw,14rem)] min-[1281px]:pt-[147px] min-[1281px]:pb-[214px]"
      >
        {/* The picture. It is sized like a "cover" background, so the tree and the fox stay together on every screen.
            On phones and upright tablets it starts under the purple bar, as in the design. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-16 bottom-0 -z-10 [container-type:size] min-[744px]:top-20 min-[1024px]:top-0"
        >
          <div className="absolute bottom-0 left-1/2 aspect-[941/1672] w-[max(100cqw,calc(100cqh*941/1672))] -translate-x-1/2 min-[744px]:aspect-[1086/1448] min-[744px]:w-[max(100cqw,calc(100cqh*1086/1448))] min-[1024px]:right-0 min-[1024px]:left-auto min-[1024px]:aspect-[1671/941] min-[1024px]:w-[max(100cqw,calc(100cqh*1671/941))] min-[1024px]:translate-x-0">
            <picture className="block h-full w-full">
              <source media="(min-width: 1024px)" srcSet={SCENE_WIDE} />
              <source media="(min-width: 744px)" srcSet={SCENE_TABLET} />
              <img
                alt=""
                className="block h-full w-full object-cover"
                decoding="async"
                fetchPriority="high"
                height={1672}
                src={SCENE_MOBILE}
                width={941}
              />
            </picture>
            {/* The Santa fox, standing next to the tree. Its place is a share of the picture, taken from the design. */}
            <img
              alt=""
              className="pointer-events-none absolute top-[68.8%] left-[51.1%] h-auto w-[28%] max-w-none min-[744px]:top-[70.3%] min-[744px]:left-[59.4%] min-[744px]:w-[20.5%] min-[1024px]:top-[57%] min-[1024px]:left-[67.2%] min-[1024px]:w-[15%] min-[1281px]:top-[55.7%] min-[1281px]:left-[66%] min-[1281px]:w-[15.5%]"
              decoding="async"
              height={1202}
              src={MASCOT}
              width={800}
            />
          </div>
          <HeroSnow />
        </div>

        <img
          alt="Outfox Energy"
          className="mx-auto h-auto w-[104px] min-[744px]:w-[216px] min-[1281px]:w-[265px]"
          height={154}
          src={LOGO_STACKED}
          width={265}
        />

        <div className="mt-[30px] flex flex-col items-start min-[744px]:mt-[113px] min-[1024px]:mt-[26px] min-[1281px]:mt-[22px]">
          <h1
            className="text-[36px] leading-[38px] font-medium text-ink min-[744px]:text-[60px] min-[744px]:leading-[63px] min-[744px]:tracking-[-0.04em]"
            id="hero-heading"
          >
            Pay less for your energy
          </h1>

          <div className="mt-4 flex max-w-2xl items-center gap-4 min-[744px]:mt-6">
            <img alt="" className="size-[50px] shrink-0 min-[744px]:size-14" height={56} src={AWARD_BADGE} width={56} />
            <div>
              <p className="text-base leading-5 font-medium text-ink min-[744px]:text-xl min-[744px]:leading-6">
                Uswitch Energy Awards 2026
              </p>
              <p className="text-xs leading-4 font-light text-ink min-[744px]:pt-1 min-[744px]:text-base min-[744px]:leading-5">
                Overall Customer Satisfaction &amp; Best Value for Money- Small Supplier
              </p>
            </div>
          </div>

          <form className="mt-4 w-full max-w-[437px] min-[744px]:mt-6" noValidate onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor={POSTCODE_INPUT_ID}>
              Enter your postcode
            </label>
            <div className="flex items-center justify-between gap-2 rounded-full border-[0.5px] border-[#e5e8e9] bg-white p-2 shadow-[0_4px_8px_rgb(0_0_0/0.1)] min-[744px]:p-3 min-[744px]:shadow-[0_4px_16px_rgb(0_0_0/0.1)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
              <div className="flex min-w-0 flex-1 items-center">
                <span className="grid size-[38px] shrink-0 place-items-center rounded-full text-brand min-[744px]:size-12">
                  <PinIcon />
                </span>
                <input
                  aria-describedby={error ? errorId : undefined}
                  aria-invalid={error ? true : undefined}
                  aria-required="true"
                  autoCapitalize="characters"
                  autoComplete="postal-code"
                  className="min-h-10 min-w-0 flex-1 bg-transparent text-[13px] tracking-[0.18px] text-ink outline-none placeholder:font-light placeholder:text-[#66777f] min-[744px]:text-base"
                  id={POSTCODE_INPUT_ID}
                  name="postcode"
                  onChange={(event) => setPostcode(event.target.value)}
                  placeholder="Enter your postcode"
                  ref={inputRef}
                  spellCheck={false}
                  type="text"
                  value={postcode}
                />
              </div>
              <button
                className="inline-flex h-11 shrink-0 items-center rounded-full bg-ink p-1 text-sm font-medium tracking-[-0.15px] whitespace-nowrap text-white transition-[background-color,scale] duration-200 hover:bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97] min-[744px]:h-12 min-[744px]:w-[169px] min-[744px]:text-base motion-reduce:transition-none motion-reduce:active:scale-100"
                type="submit"
              >
                <span className="pr-2 pl-3 min-[744px]:flex-1 min-[744px]:pr-3 min-[744px]:pl-6 min-[744px]:text-right">Get a quote</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-brand min-[744px]:size-10">
                  <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
                </span>
              </button>
            </div>
            {error ? (
              <p
                className="mt-3 inline-block rounded-full bg-white px-4 py-1.5 text-base font-medium text-danger"
                id={errorId}
                role="alert"
              >
                {error}
              </p>
            ) : null}
          </form>

          <a
            className="mt-4 flex flex-col items-start gap-1 rounded-md text-xs leading-4 text-[#334b53] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand min-[744px]:flex-row min-[744px]:items-center min-[744px]:gap-2 min-[744px]:text-sm min-[744px]:leading-[17px]"
            href={TRUSTPILOT_PAGE}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="flex flex-col items-start gap-2 min-[744px]:flex-row min-[744px]:items-center min-[744px]:gap-[9px]">
              <Stars size={20} />
              <span>
                <strong className="font-medium text-ink">Excellent {TRUSTPILOT_SCORE}</strong> out of 5 · Trustpilot
              </span>
            </span>
            <span aria-hidden="true" className="hidden h-5 w-px bg-[#606060] min-[744px]:block" />
            <span>
              Rated on <strong className="font-medium text-ink">{TRUSTPILOT_REVIEW_COUNT}</strong> reviews
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>
    </div>
  );
}
