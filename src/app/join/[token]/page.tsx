import JoinClient from './JoinClient';

export default async function JoinSalonPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <JoinClient joinToken={token} />;
}
