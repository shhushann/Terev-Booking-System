import { AppShell, LogoMark } from "../components/Layout.jsx";
import { PrimaryButton, SecondaryButton } from "../components/Primitives.jsx";
import { SkylineIllustration } from "../components/SkylineIllustration.jsx";

export default function WelcomeScreen({ onGetStarted }) {
  return (
    <AppShell className="welcome-screen" padded={false}>
      <div className="welcome-screen__flourish" aria-hidden="true" />
      <div className="welcome-screen__brand">
        <LogoMark size="large" />
        <h1>Terev</h1>
        <p>RESERVATIONS • YEREVAN</p>
      </div>

      <section className="welcome-screen__copy">
        <h2>Your table in Yerevan</h2>
        <p>Event spaces for every celebration. Easy to find. Easy to book.</p>
      </section>

      <SkylineIllustration />

      <div className="carousel-dots" aria-hidden="true">
        <span className="is-active" />
        <span />
        <span />
      </div>

      <div className="welcome-screen__actions">
        <PrimaryButton onClick={onGetStarted}>Get Started</PrimaryButton>
        <SecondaryButton onClick={onGetStarted}>Log in / Sign up</SecondaryButton>
      </div>
    </AppShell>
  );
}
