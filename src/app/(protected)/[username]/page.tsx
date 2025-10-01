import ProfileContainer from "@/components/profile/ProfileContainer";

export default async function ProfileByUsernamePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  return (
    <div className="container mx-auto px-4 py-6">
      <ProfileContainer username={username} />
    </div>
  );
}
