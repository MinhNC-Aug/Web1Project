const SUPABASE_URL = "https://ausiroqaayoroxuwlvvp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_p_R6ssRQjLG0NsB3-DODqA_rnQE8h0-";

const { createClient } = supabase;
const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function renderView(templateId, viewId, data) {
    let source = document.querySelector(`#${templateId}`).innerHTML;
    let template = Handlebars.compile(source);
    document.querySelector(`#${viewId}`).innerHTML = template({
        data: data,
    });
}

async function handleUpdateProfile(e) {
    e.preventDefault();

    const modal = document.querySelector("#crud-modal");
    if (!modal) return;

    const name = modal.querySelector("#name").value;
    const id = modal.querySelector("#id").value;
    const message = modal.querySelector("#message");

    try {
        await updateUserProfile(id, name);
        message.innerText = "";
        modal.querySelector("[data-modal-hide]").click();
    } catch (error) {
        console.error(error)
        message.innerText = error.message;
    }
}

function handleLogoutButton() {
    document.querySelectorAll(".logout-btn").forEach((btn) => {
        btn.onclick = async () => {
            try {
                await logout();
            } catch (error) {
                alert(error);
            }
        };
    });
}

(async function initPage() {
    handleLogoutButton();
}) ()
