import {projectdata} from '/assets/js/projectdata.js';
var templates = document.createElement( 'template' );
templates.innerHTML = await ( await fetch( '/assets/templates.html' )).text();

const t_head_title_description = templates.content.querySelector("#t_head_title_description");
const t_page_heading = templates.content.querySelector("#t_page_heading");
const t_video_large = templates.content.querySelector("#t_video_large");
const t_video_small = templates.content.querySelector("#t_video_small");
// const t_img_large = templates.content.querySelector("#t_img_large");
// const t_img_small = templates.content.querySelector("#t_img_small");
const t_img = templates.content.querySelector("#t_img");
const t_inline_summary_title = templates.content.querySelector("#t_inline_summary_title");
const t_project_summary_copy = templates.content.querySelector("#t_project_summary_copy");

const projectid = new URLSearchParams(window.location.search).get("projectid");

const content = projectdata[projectid];
const contentContainer = document.querySelector("#project-summary-content");
let item, newnode, lasttype;
for (let key in content) {
  if (content.hasOwnProperty(key)) {
    item = content[key];
    switch (item.type) {
      case "head_title_description":
        newnode = t_head_title_description.content.cloneNode(true);
        newnode.querySelector("meta").setAttribute("content", item.value);
        newnode.querySelector("title").innerHTML = item.value;
        document.querySelector("head").appendChild(newnode);
        break;
      case "page_heading":
        // Inject page heading
        newnode = t_page_heading.content.cloneNode(true);
        newnode.querySelector("[data-text]").textContent = item.value;
        contentContainer.prepend(newnode);
        break;
      case "video_large":
        // Inject large video
        newnode = t_video_large.content.cloneNode(true);
        newnode.querySelector("video").setAttribute("src", item.value);
        contentContainer.appendChild(newnode);
        break;
      case "video_small":
        // Inject small video
        newnode = t_video_small.content.cloneNode(true);
        newnode.querySelector("video").setAttribute("src", item.value);
        contentContainer.appendChild(newnode);
        break;
      case "img":
        // Inject image
        newnode = t_img.content.cloneNode(true);
        newnode.querySelector("img").setAttribute("src", item.value);
        contentContainer.appendChild(newnode);
        break;
      case "inline_summary_title":
        // Inject inline summary title
        newnode = t_inline_summary_title.content.cloneNode(true);
        newnode.querySelector("[data-text]").innerHTML = item.value;
        
        // if (lasttype === "project_summary_copy") {
        //   newnode.querySelector(".inline-summary-title").className += " large-top-margin";
        // } else {
        //   newnode.querySelector(".inline-summary-title").className += " med-top-margin";
        // }
        newnode.querySelector(".inline-summary-title").className += " large-top-margin";

        contentContainer.appendChild(newnode);
        break;
      case "project_summary_copy":
        // Inject project summary copy
        newnode = t_project_summary_copy.content.cloneNode(true);
        newnode.querySelector("[data-text]").innerHTML = item.value;
        contentContainer.appendChild(newnode);
        break;
      default:
        console.warn("Unknown content type:", item.type);
    }
    lasttype = item.type;
  }
}