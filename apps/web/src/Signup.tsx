import { useI18n } from "./i18n";

export const signupEmail = "sthlm@pickleplay.se";

export function SignupNote() {
  const { t } = useI18n();

  return (
    <div className="signup" id="signup">
      <p>{t("signup1")}</p>
      <p>{t("signup2")}</p>
      <p>
        {t("signup3")} <a href={`mailto:${signupEmail}`}>{signupEmail}</a>.
      </p>
    </div>
  );
}
