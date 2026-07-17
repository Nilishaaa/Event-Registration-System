import { Sparkles } from "lucide-react";
import RegistrationForm from "../components/RegistrationForm";

const RegisterPage = () => {
  return (
    <div className="register-page">
      <div className="register-hero fade-in">
        <span className="eyebrow">
          <Sparkles size={14} />
          Registrations are now open
        </span>
        <h1>Join Our Upcoming Events</h1>
        <p>
          Pick from a curated lineup of tech, business, and creative events —
          reserve your seat in less than a minute.
        </p>
      </div>

      <RegistrationForm />
    </div>
  );
};

export default RegisterPage;
