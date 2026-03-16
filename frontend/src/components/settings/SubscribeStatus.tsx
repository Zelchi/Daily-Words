import { useEffect, useState } from "react";
import { styled } from "styled-components";
import { useApi } from "../../hooks/useAPI";

type CheckoutResponse = {
    sessionId: string;
    url?: string;
};

type PortalResponse = {
    url: string;
};

type SubscriptionView = "loading" | "subscribe" | "manage";

const Wrapper = styled.div`
    width: 100%;
`;

const Text = styled.p`
    width: 100%;
    font-size: 16px;
    text-align: center;
    border-bottom: 1px solid var(--primary);
`;

const Actions = styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 16px;
`;

const ActionButton = styled.button`
    padding: 0px 10px;
    width: 50%;
    height: 35px;
    border-radius: 6px;
    border: none;
    background: var(--primary);
    color: var(--text);
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.1);

    &:hover {
        filter: brightness(1.1);
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        filter: none;
    }
`;

const Status = styled.button<{ $status: SubscriptionView }>`
    padding: 0px 10px;
    width: 50%;
    height: 35px;
    border-radius: 6px;
    border: none;
    background: ${({ $status }) => {
        switch ($status) {
            case "manage":
                return "green";
            case "subscribe":
                return "red";
            default:
                return "var(--primary)";
        }
    }};
    box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.1);
    color: var(--text);
    transition: all 0.2s ease;
`;

const ErrorText = styled.p`
    color: #d00;
    margin-top: 16px;
`;

export default function SubscribeStatus() {

    const { GET, POST } = useApi();
    const [loadingCheckout, setLoadingCheckout] = useState(false);
    const [loadingPortal, setLoadingPortal] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [view, setView] = useState<SubscriptionView>("loading");

    useEffect(() => {
        const loadStatus = async () => {
            try {
                const data = await GET("/payment/check-status");
                const status = String(data.status).toLowerCase();

                if (status === "active") {
                    setView("manage");
                    return;
                }

                if (status === "canceled") {
                    setView("subscribe");
                    return;
                }

                setView("subscribe");
            } catch {
                setView("subscribe");
            }
        };
        loadStatus();
    }, [GET]);

    const handleSubscribe = async () => {
        try {
            setError(null);
            setLoadingCheckout(true);

            const successUrl = `${window.location.origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`;
            const cancelUrl = `${window.location.origin}/billing/cancel`;

            const data = await POST("/payment/checkout-session", {
                priceId: import.meta.env.VITE_STRIPE_PRICE_ID,
                successUrl,
                cancelUrl,
            }) as CheckoutResponse;

            if (!data.url) throw new Error("Checkout URL não retornada pelo backend.");
            window.location.assign(data.url);
        } catch (err: any) {
            setError(err?.response?.data?.message || err?.message || "Erro ao iniciar checkout.");
        } finally {
            setLoadingCheckout(false);
        }
    };

    const handleManageSubscription = async () => {
        try {
            setError(null);
            setLoadingPortal(true);

            const returnUrl = `${window.location.origin}/settings/billing`;
            const data = await POST("/payment/portal-session", { returnUrl }) as PortalResponse;

            window.location.assign(data.url);
        } catch {
            setError("Erro ao abrir portal de cobrança.");
        } finally {
            setLoadingPortal(false);
        }
    };

    return (
        <Wrapper>
            <Text>Gerencie sua assinatura</Text>

            <Actions>
                {view === "subscribe" && (
                    <ActionButton onClick={handleSubscribe} disabled={loadingCheckout || loadingPortal}>
                        {loadingCheckout ? "Redirecionando..." : "Assinar agora"}
                    </ActionButton>
                )}

                {view === "manage" && (
                    <ActionButton onClick={handleManageSubscription} disabled={loadingCheckout || loadingPortal}>
                        {loadingPortal ? "Abrindo portal..." : "Gerenciar assinatura"}
                    </ActionButton>
                )}
                <Status $status={view}>
                    {(() => {
                        switch (view) {
                            case "subscribe": return <p>Desativado</p>;
                            case "manage": return <p>Ativado</p>;
                            default: return <p>Carregando...</p>;
                        }
                    })()}
                </Status>
            </Actions>

            {error && <ErrorText>{error}</ErrorText>}
        </Wrapper>
    );
}