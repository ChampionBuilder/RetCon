import { ModalDialog } from "@/shared/ui";

type CommunityReminderDialogProps = {
  onClose: () => void;
};

const feedbackThreadUrl =
  "https://discord.com/channels/1372170926598131874/1506734717456613448/1506734906213138553";

export function CommunityReminderDialog({
  onClose,
}: CommunityReminderDialogProps) {
  return (
    <ModalDialog
      ariaLabel="Welcome to RetCon"
      className="community-reminder-dialog"
      closeOnBackdrop={false}
      title="Welcome to RetCon"
      onClose={onClose}
    >
      <div className="community-reminder-dialog__content">
        <section>
          <h4>DID YOU KNOW?</h4>
          <p>
            You can change your CAMS type by clicking the <strong>CAMS icon</strong>.
          </p>
        </section>
        <section>
          <h4>FEEDBACK</h4>
          <p>
            Found a bug or have an idea for RetCon? Let us know in the{" "}
            <a href={feedbackThreadUrl} rel="noreferrer" target="_blank">
              RetCon thread on the official Champions Online Discord
            </a>
            .
          </p>
        </section>
      </div>
    </ModalDialog>
  );
}
