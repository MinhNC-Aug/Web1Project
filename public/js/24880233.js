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
