function createPost() {
  const content = document.getElementById("postContent").value.trim();
  if (!content) {
    alert("Write something");
    return;
  }
  const post = `<div class="feed-post">

<div class="d-flex gap-3 mb-2">

<div class="avatar">U</div>

<div class= "d-flex align-items-center gap-2">
<strong id="feedUserName">User</strong> 
<div class="text-muted small"> Now</div>
</div>

</div>

<p>${content}</p>

<div class="d-flex align-items-center gap-2 mt-2">
  <button class="btn btn-sm btn-outline-primary" onclick="toggleLike(this)">
        👍 Like <span>(0)</span>
  </button>

  <button class="btn btn-sm btn-outline-secondary" onclick="toggleComments(this)">
    💬 Comment
  </button>
</div>

   
    <div class="mt-2 d-none">
      <div class="d-flex gap-2 mt-2">
        <inputclass="form-control form-control-sm" placeholder="Write a comment..." />
        <button class="btn btn-sm btn-dark" onclick="addComment(this)">Send</button>
      </div>
      <div class="small mt-2 text-muted">No comments yet</div>
    </div>

  </div>



</div>
`;

  document.getElementById("feedPosts").insertAdjacentHTML("afterbegin", post);
  document.getElementById("postContent").value = "";
}

function showPage(page, event) {
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.add("d-none");
  });

  document.getElementById(page).classList.remove("d-none");

  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.remove("active");
  });

  event.target.classList.add("active");
}
