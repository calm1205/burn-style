import { useSignInForm } from "./model"
import { AuthPageLayout } from "./ui/AuthPageLayout"
import { AuthSubmitButton } from "./ui/AuthSubmitButton"
import { AuthUsernameInput } from "./ui/AuthUsernameInput"

export const SignInPage = () => {
  const signInForm = useSignInForm()

  return (
    <AuthPageLayout
      title="Sign In"
      onSubmit={(event) => {
        void signInForm.signIn(event)
      }}
      error={signInForm.error}
      footer={{ text: "Don't have an account? ", linkTo: "/signup", linkLabel: "Sign Up" }}
    >
      <AuthUsernameInput
        value={signInForm.username}
        onChange={signInForm.setUsername}
        loading={signInForm.loading}
        onClear={signInForm.clearUsername}
      />
      <AuthSubmitButton loading={signInForm.loading} loadingLabel="Signing in..." label="Sign In" />
    </AuthPageLayout>
  )
}
