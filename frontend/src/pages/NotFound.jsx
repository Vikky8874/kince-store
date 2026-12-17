import { Link } from "react-router-dom";
import { GlassCard, GlassButton } from "../components/glass";

const NotFound = () => (
  <div className="mx-auto max-w-lg px-4 py-24 text-center">
    <GlassCard elevated>
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
      <Link to="/">
        <GlassButton className="mt-6">Back to Home</GlassButton>
      </Link>
    </GlassCard>
  </div>
);

export default NotFound;
