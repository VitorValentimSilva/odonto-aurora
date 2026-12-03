/** Without JS, shows content that the reveal animations start hidden. Mount once in the layout. */
export function NoScriptReveal() {
  return (
    <noscript>
      <style>
        {"[data-reveal]{opacity:1!important;transform:none!important}"}
      </style>
    </noscript>
  );
}
