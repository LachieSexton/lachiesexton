// The code samples that rotate in the hero's code card.
//   type   shown in the pill (and in the dot's label)
//   name   shown as the file name
//   code   the snippet itself; indentation is kept exactly as written
export const snippets = [
  {
    type: 'Script Include',
    name: 'GroupUtils.js',
    code: `// Small, readable, easy to test.
function getActiveMembers(groupId) {
    if (!groupId) return [];

    var gr = new GlideRecord('sys_user_grmember');
    gr.addQuery('group', groupId);
    gr.addQuery('user.active', true);
    gr.query();

    var users = [];
    while (gr.next()) users.push(gr.getValue('user'));
    return users;
}`,
  },
  {
    type: 'Business Rule',
    name: 'Block close with open tasks',
    code: `(function executeRule(current, previous) {
    // Don't close a change while tasks are still open
    var tasks = new GlideAggregate('change_task');
    tasks.addQuery('change_request', current.sys_id);
    tasks.addActiveQuery();
    tasks.addAggregate('COUNT');
    tasks.query();

    if (tasks.next() && tasks.getAggregate('COUNT') > 0) {
        gs.addErrorMessage('Close all change tasks first.');
        current.setAbortAction(true);
    }
})(current, previous);`,
  },
  {
    type: 'Client Script',
    name: 'Show asset tag for hardware',
    code: `function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading || newValue === '') return;

    // Only ask for an asset tag when it matters
    var isHardware = newValue === 'hardware';
    g_form.setDisplay('u_asset_tag', isHardware);
    g_form.setMandatory('u_asset_tag', isHardware);
}`,
  },
  {
    type: 'Email Script',
    name: 'request_status_summary',
    code: `(function runMailScript(current, template, email,
        email_action, event) {

    // A plain-language line at the top of the email
    var caller = current.caller_id.getDisplayValue();
    template.print('Hi ' + caller + ',');
    template.print('Your request ' + current.number +
        ' is now ' + current.state.getDisplayValue() + '.');

})(current, template, email, email_action, event);`,
  },
  {
    type: 'Scheduled Job',
    name: 'Nightly tidy-up',
    code: `// Close resolved incidents after five days
var gr = new GlideRecord('incident');
gr.addQuery('state', 6);
gr.addQuery('resolved_at', '<', gs.daysAgoStart(5));
gr.setLimit(500);
gr.query();

while (gr.next()) {
    gr.setValue('state', 7);
    gr.update();
}`,
  },
]
