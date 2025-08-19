import ProfileContainer from "@/components/profile/ProfileContainer";

export default function ProfileByUsernamePage({
  params,
}: {
  params: { username: string };
}) {
  return (
    <div className="container mx-auto px-4 py-6">
      <ProfileContainer username={params.username} />
    </div>
  );
}
