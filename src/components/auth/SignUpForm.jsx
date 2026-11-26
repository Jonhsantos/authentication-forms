export default function SignUpForm({ onSwitchForm }) {
  // restante do componente

  return (
    <section>
      {/* formulário */}
      <p>
        Already have an account?{' '}
        <button type="button" onClick={onSwitchForm}>
          Sign In
        </button>
      </p>
    </section>
  );
}