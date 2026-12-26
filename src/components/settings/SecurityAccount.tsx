import { useState } from "react";
import { api } from "../../lib/api";
import DeleteAccountModal from "./DeleteAccountModal"; // ajuste o caminho conforme sua estrutura de pastas

type FeedbackMessage = {
  type: "success" | "error";
  text: string;
};

const DELETE_WARNING =
  "Ao excluir, sua conta será desativada por 30 dias. Fazendo login novamente nesse período, ela é reativada automaticamente. Sem login em 30 dias, todos os seus dados são apagados de forma permanente.";

export default function SecuritySettings() {
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const showFeedback = (message: FeedbackMessage) => {
    setFeedback(message);
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSave = async () => {
    setFeedback(null);

    if (!password || !newPassword || !confirmNewPassword) {
      showFeedback({ type: "error", text: "Preencha todos os campos." });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      showFeedback({
        type: "error",
        text: "A nova senha e a confirmação não são iguais.",
      });
      return;
    }

    if (newPassword.length < 8) {
      showFeedback({
        type: "error",
        text: "A nova senha deve ter pelo menos 8 caracteres.",
      });
      return;
    }

    try {
      setSaving(true);

      await api.post("/auth/change-password", {
        current_password: password,
        new_password: newPassword,
        confirm_new_password: confirmNewPassword,
      });

      showFeedback({ type: "success", text: "Senha alterada com sucesso." });

      setPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (error: any) {
      console.error("Erro ao realizar a alteração de senha:", error);

      const message =
        error?.response?.data?.detail || "Não foi possível alterar sua senha.";

      showFeedback({ type: "error", text: message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium mb-4">Alterar senha</h4>

        <div className="space-y-4">
          {/* Senha atual */}
          <div>
            <label className="block text-ice-dim text-sm font-medium mb-1.5">
              Senha atual
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-5 py-3 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {/* Nova senha */}
          <div>
            <label className="block text-ice-dim text-sm font-medium mb-1.5">
              Nova senha
            </label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-5 py-3 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {/* Confirmar nova senha */}
          <div>
            <label className="block text-ice-dim text-sm font-medium mb-1.5">
              Confirmar nova senha
            </label>

            <input
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              className="w-full bg-background border border-border rounded-xl px-5 py-3 text-ice placeholder:text-ice-dim focus:border-accent focus:shadow-[0_0_0_1px_#DCEEF3] outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          {/* Mensagem de feedback */}
          {feedback && (
            <div
              className={`text-sm rounded-xl px-4 py-3 border ${
                feedback.type === "success"
                  ? "bg-ice/10 border-ice/30 text-ice"
                  : "bg-danger/10 border-danger/30 text-danger"
              }`}
            >
              {feedback.text}
            </div>
          )}

          {/* Botão */}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 bg-ice text-black font-grotesk font-bold rounded-lg hover:bg-accent transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? "Salvando..." : "Alterar senha"}
          </button>
        </div>
      </div>

      {/* Excluir conta */}
      <div className="pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-danger">Excluir conta</h4>

            <p className="text-ice-dim text-sm">{DELETE_WARNING}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="px-6 py-2.5 border border-danger/30 text-danger rounded-lg hover:bg-danger/10 transition-colors text-sm font-medium"
          >
            Excluir
          </button>
        </div>
      </div>

      <DeleteAccountModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      />
    </div>
  );
}