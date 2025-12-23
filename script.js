function generatePlan() {
  const area = document.getElementById("area").value;
  const bedroom = document.getElementById("bedroom").value;
  const kitchen = document.getElementById("kitchen").value;
  const washroom = document.getElementById("washroom").value;
  const storage = document.getElementById("storage").value;
  const hall = document.getElementById("hall").value;

  const plans = document.getElementById("plans");
  plans.innerHTML = "";

  for (let i = 1; i <= 3; i++) {
    const planDiv = document.createElement("div");
    planDiv.className = "plan";

    let rooms = "";

    for (let b = 0; b < bedroom; b++) rooms += <div class="room">Bedroom</div>;
    for (let h = 0; h < hall; h++) rooms += <div class="room">Hall</div>;
    for (let k = 0; k < kitchen; k++) rooms += <div class="room">Kitchen</div>;
    for (let w = 0; w < washroom; w++) rooms += <div class="room">Washroom</div>;
    for (let s = 0; s < storage; s++) rooms += <div class="room">Storage</div>;

    planDiv.innerHTML = `
      <h3>Plan ${i}</h3>
      <p><strong>Land:</strong> ${area} sq.ft</p>
      <p><strong>Type:</strong> ${i === 1 ? "Compact" : i === 2 ? "Balanced" : "Luxury"}</p>
      <div class="layout">
        ${rooms}
      </div>
    `;

    plans.appendChild(planDiv);
  }
}