import React from 'react'
import Button from '../components/Button'
import './Landing.css'

/* ── Inline SVG icons ── */
const IconArrow = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const IconStar = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 2l1.8 3.6L14 6.3l-3 2.9.7 4.1L8 11.2l-3.7 2.1.7-4.1L2 6.3l4.2-.7L8 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
)

const IconPlus = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/* ── Data ── */
const VARIANTS = ['primary', 'neutral', 'subtle']
const SIZES = ['medium', 'small']
const STATES = [
  { label: 'Default',   disabled: false, className: '' },
  { label: 'Hover*',    disabled: false, className: 'btn--force-hover' },
  { label: 'Disabled',  disabled: true,  className: '' },
]

const ICON_CASES = [
  { label: 'Icon Start (Arrow)',  iconStart: <IconArrow />,  iconEnd: null },
  { label: 'Icon End (Arrow)',    iconStart: null,           iconEnd: <IconArrow /> },
  { label: 'Icon Start (Star)',   iconStart: <IconStar />,   iconEnd: null },
  { label: 'Icon Both',          iconStart: <IconPlus />,   iconEnd: <IconArrow /> },
]

export default function Landing() {
  return (
    <main className="landing">
      <header className="landing__header">
        <h1 className="landing__title">MplanitBridge</h1>
        <p className="landing__subtitle">Button Component Showcase</p>
      </header>

      {/* ── Main grid: variant × size × state ── */}
      {VARIANTS.map((variant) => (
        <section key={variant} className="showcase-section">
          <h2 className="showcase-section__heading">
            variant = <code>{variant}</code>
          </h2>

          <div className="showcase-table">
            {/* header row */}
            <div className="showcase-table__row showcase-table__row--header">
              <div className="showcase-table__cell showcase-table__cell--label" />
              {STATES.map((s) => (
                <div key={s.label} className="showcase-table__cell showcase-table__cell--heading">
                  {s.label}
                </div>
              ))}
            </div>

            {/* data rows */}
            {SIZES.map((size) => (
              <div key={size} className="showcase-table__row">
                <div className="showcase-table__cell showcase-table__cell--label">
                  size = <code>{size}</code>
                </div>
                {STATES.map((state) => (
                  <div key={state.label} className="showcase-table__cell">
                    <Button
                      label={`${variant} / ${size}`}
                      variant={variant}
                      size={size}
                      disabled={state.disabled}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* ── Icon section ── */}
      <section className="showcase-section">
        <h2 className="showcase-section__heading">Icon Cases</h2>
        <div className="icon-grid">
          {ICON_CASES.map((ic) =>
            VARIANTS.map((variant) => (
              <div key={`${ic.label}-${variant}`} className="icon-grid__item">
                <span className="icon-grid__caption">{ic.label} · {variant}</span>
                <div className="icon-grid__row">
                  {SIZES.map((size) => (
                    <Button
                      key={size}
                      label={ic.label.split(' ')[1]}
                      variant={variant}
                      size={size}
                      iconStart={ic.iconStart}
                      iconEnd={ic.iconEnd}
                    />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <footer className="landing__footer">
        <p>* Hover 상태는 마우스를 버튼 위에 올리면 실제 CSS hover 효과가 적용됩니다.</p>
      </footer>
    </main>
  )
}
