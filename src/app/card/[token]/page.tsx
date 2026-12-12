import CardClient from './CardClient';

export default async function LoyaltyCardPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <CardClient cardToken={token} />;
}
