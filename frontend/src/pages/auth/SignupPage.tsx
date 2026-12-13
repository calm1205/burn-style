import { useSignupForm } from "./model"
import { AuthPageLayout } from "./ui/AuthPageLayout"
import { AuthSubmitButton } from "./ui/AuthSubmitButton"
import { AuthUsernameInput } from "./ui/AuthUsernameInput"

export const SignupPage = () => {
  const signupForm = useSignupForm()

  return (
    <AuthPageLayout
      title="Sign Up"
      onSubmit={(event) => {
        void signupForm.signUp(event)
      }}
      error={signupForm.error}
      footer={{ text: "Already have an account? ", linkTo: "/signin", linkLabel: "Sign In" }}
    >
      <AuthUsernameInput
        value={signupForm.username}
        onChange={signupForm.setUsername}
        loading={signupForm.loading}
      />
      <AuthSubmitButton loading={signupForm.loading} loadingLabel="Signing up..." label="Sign Up" />
    </AuthPageLayout>
  )
}
