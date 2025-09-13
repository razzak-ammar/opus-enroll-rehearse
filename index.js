//

// window.onload = function () {
//   let currentHTML = document.body.innerHTML;
//   document.body.innerHTML = 'Loading...';
//   setTimeout(() => {
//     document.body.innerHTML = currentHTML;
//   }, 3000);
// };

function clickEnroll() {
  let popup = document.createElement('div');
  popup.innerHTML = `
  
  <div id="ptModContent_0" class="ps_modal_content" style="display: block; position: absolute;"><div id="msgcontainer" class="ps_box-msgcontainer"><div id="alertmsg" class="ps_box-msgalert"><div id="shortmsg" class="ps_box-msgshort">Are you sure you want to delete the Class(es) ? </div><div id="msgnum" class="ps_box-msgnum">(14770, 574)</div><div id="othermsg" class="ps_box-msgother"> </div><div id="longmsg" class="ps_box-msglong"></div></div><div id="buttoncontainer" class="ps_box-msgactions"><div class="ps_box-button psc_yes" id="win8div#ICYes"><span id="#ICYes$span" class="ps-button-wrapper"><a id="#ICYes" class="ps-button" role="button" href="javascript:void(0);" onclick="javascript:oParentWin.submitAction_win8(oParentWin.document.win8, '#ICYes');closeMsg(null,modId);" aria-describedby="alertmsg"><span class="ps-text">Yes</span></a></span></div><div class="ps_box-button psc_no" id="win8div#ICNo"><span id="#ICNo$span" class="ps-button-wrapper"><a id="#ICNo" class="ps-button" role="button" href="javascript:void(0);" onclick="javascript:oParentWin.submitAction_win8(oParentWin.document.win8, '#ICNo');closeMsg(null,modId);"><span class="ps-text">No</span></a></span></div></div></div></div>

  `;

  document.body.append(popup);
}
