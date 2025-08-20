export default function Profile() {
  return (
    <div>
      <h2>Profile Settings</h2>
      <form>
        <input type="text" placeholder="Full Name" />
        <br />
        <input type="email" placeholder="Email" />
        <br />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
