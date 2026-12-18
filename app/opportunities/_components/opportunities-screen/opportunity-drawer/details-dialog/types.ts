export interface DetailsDialogProps {
  dialogId: string;
  dialogLabel: string;
  specimenMode: boolean;
  onClose: () => void;
  children: React.ReactNode;
}
