async function loadMatches(){

    const res = await fetch('/students');
    const data = await res.json();

    let html = '';

    data.forEach(student => {

        html += `
        <div class="col-md-4 mb-4">

            <div class="card shadow match-card h-100">

                <div class="card-body">

                    <h4 class="fw-bold">
                        ${student.name}
                    </h4>

                    <hr>

                    <p>
                        <strong>Has Skill:</strong>
                    </p>

                    <span class="badge bg-success">
                        ${student.skill_have}
                    </span>

                    <br><br>

                    <p>
                        <strong>Wants To Learn:</strong>
                    </p>

                    <span class="badge bg-primary">
                        ${student.skill_want}
                    </span>

                    <br><br>

                    <button class="btn btn-outline-success w-100">
                        Connect
                    </button>

                </div>

            </div>

        </div>
        `;
    });

    document.getElementById('matches').innerHTML = html;
}