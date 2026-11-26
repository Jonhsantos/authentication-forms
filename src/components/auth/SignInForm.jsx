import Input from '../ui/Input.jsx';
import Button from '../ui/Button.jsx';
import AuthDivider from './AuthDivider.jsx';
import SocialLogin from './SocialLogin.jsx';

export default function SignInForm() {
  return (
    <section className="flex w-[min(480px,calc(100vw-32px))] flex-col items-center gap-[18px] rounded-3xl border border-[rgba(0,53,102,0.88)] bg-[rgba(0,29,61,0.67)] px-[30px] pt-[34px] pb-[30px] shadow-[0_24px_48px_-8px_rgba(0,0,0,0.38)] backdrop-blur-[11px]">
      <header>
        <h1>Welcome Back</h1>
        <p>Sign in to continue your journey</p>
      </header>

      <div>
        <Input id="signin-email" label="Email Address" type="email" name="email" placeholder="you@example.com" />
        <Input id="signin-password" label="Password" type="password" name="password" placeholder="••••••••" />
      </div>

      <div>
        <span>Remember me</span>
        <button type="button">Forgot password?</button>
      </div>

      <Button type="button">Sign In</Button>
      <AuthDivider />
      <SocialLogin />

      <div>
        <span>Don't have an account?</span>
        <button type="button">Sign Up</button>
      </div>
    </section>
  );
}
