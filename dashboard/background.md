this is a source code of animated svg forest.. i want this animation as the footer..it should be visible all the time and the animation should be running all the time..remove the current footer that we have and replace it w this

a trees growing should be visible all the time and on scrolling down there should be a brief formal description/ footer on the green bg



//html

<div id="trees"></div>
<section></section>

//css(scss)

$treeCount: 20;
$maxHeight: 105%;
$minHeight: 25%;
$minWidth: $minHeight * (2/5);

$bg: hsl(43, 100%, 95%);
$fg: hsl(80, 40%, 20%);
$steps: 5;

html, body {
  height: 100%;
  width: 100%;
}

body {
  background: $bg;
}

#trees {
  position: relative;
  background: $bg;
  overflow: hidden;
  height: 25vh;
  width: 100%;
  margin-top: 70vh;
}

section {
  background: $fg;
  height: 100vh;
}

.tree {
  stroke: $fg;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.2px;
  pointer-events: none;

  display: block;
  position: absolute;
  bottom: -5px;
  
  transform-origin: center calc(100% - 5px);
  
  path:not(.trunk) {
    pointer-events: none;
  }
}

.tree path {
  pointer-events: visibleStroke;
}

@for $i from 1 through $treeCount {
  .tree:nth-of-type(#{$i}) {
    $rand: random();
    $gamma: $rand;
    $height: ($gamma * ($maxHeight - $minHeight)) + $minHeight;
    $width: $height * (2/5);
    @if (random() > 0.5) {
      transform: scaleX(-1);
    }
    
    height: $height;
    left: (random() * (100 + ($minWidth / 2))) - ($minWidth / 4);
    // top: ((($height - $minHeight) / ($maxHeight - $minHeight)) * ($maxHeight / 2)) - ($minHeight / 2);
    z-index: round(($height * 100) / (($height * 100) * 0 + 1));
    
    $scale: round((($height - $minHeight)  / ($maxHeight - $minHeight)) * ($steps - 1));
    $r: red($bg) + (((red($fg) - red($bg)) / $steps) * ($scale + 1));
    $g: green($bg) + (((green($fg) - green($bg)) / $steps) * ($scale + 1));
    $b: blue($bg) + (((blue($fg) - blue($bg)) / $steps) * ($scale + 1));
    stroke: rgb($r, $g, $b);
    
    // transform: rotate($scale * 10deg);
    
    .trunk {
      fill: rgb($r, $g, $b);
    }
  }
}

//js

var tree1 = '<svg class="tree" viewBox="15 -40 20 40">' +
  '<path class="trunk" d="m25,5 l-1,32 a2,2 0 0,0 2,0 l-1,-32"/>' +
  '<path d="m25,5 a10,10 0 0 1 -2,6" class="left"/>' +
  '<path d="m25,8 a5,5 0 0 1 -2,3" class="left"/>' +
  '<path d="m25,5 a15,15 0 0 0 3,9" class="right"/>' +
  '<path d="m25,10 a6,6 0 0 0 2,3.5" class="right"/>' +
  '<path d="m25,8 a8,8 0 0 1 -4,8" class="left"/>' +
  '<path d="m25,10 a6,6 0 0 1 -3,6" class="left"/>' +
  '<path d="m25,11 a9,9 0 0 0 6,8" class="right"/>' +
  '<path d="m25,13 a8,8 0 0 0 5,6.5" class="right"/>' +
  '<path d="m25,16 a8,8 0 0 0 3,3.5" class="right"/>' +
  '<path d="m25,12 a9,9 0 0 1 -6,9" class="left"/>' +
  '<path d="m25,14 a8,8 0 0 1 -5,7.5" class="left"/>' +
  '<path d="m25,15 a7,7 0 0 1 -3,6.5" class="left"/>' +
  '<path d="m25,22 a10,10 0 0 0 8,5" class="right"/>' +
  '<path d="m25,23 a9,9 0 0 0 7,4.5" class="right"/>' +
  '<path d="m25,24 a8,8 0 0 0 4,3.5" class="right"/>' +
  '<path d="m25,18 a8,8 0 0 1 -6,8" class="left"/>' +
  '<path d="m25,22 a7,7 0 0 1 -4,4" class="left"/>' +
  '<path d="m25,18 a6,6 0 0 0 6,5" class="right"/>' +
  '<path d="m25,20 a7,7 0 0 0 3,3" class="right"/>' +
  '<path d="m25,23.5 a7,7 0 0 1 -8,5" class="left"/>' +
  '<path d="m25,25.5 a8,8 0 0 1 -6,4" class="left"/>' +
  '<path d="m25,27 a8,8 0 0 1 -3,2.5" class="left"/>' +
  '<path d="m25,27 a9,9 0 0 0 9,4" class="right"/>' +
  '<path d="m25,28 a9,9 0 0 0 8,4" class="right"/>' +
  '<path d="m25,29 a10,10 0 0 0 6,3.5" class="right"/>' +
  '<path d="m25,30 a7,7 0 0 0 3,2.5" class="right"/>' +
  '<path d="m25,29 a9,9 0 0 1 -9,4" class="left"/>' +
  '<path d="m25,30 a9,9 0 0 1 -8,4" class="left"/>' +
  '<path d="m25,31 a10,10 0 0 1 -6,3.5" class="left"/>' +
  '<path d="m25,32 a7,7 0 0 1 -3,2.5" class="left"/>' +
'</svg>';

var tree2 = '<svg class="tree" viewBox="15 -40 20 40">' +
  '<path class="trunk" d="m25,22 l-0.5,15 a1,1 0 0,0 1,0 l-0.5,-15"/>' +
  '<path d="m25,18 a10,10 0 0 1 -2,6" class="left"/>' +
  '<path d="m25,21 a5,5 0 0 1 -2,3" class="left"/>' +
  '<path d="m25,18 a15,15 0 0 0 3,9" class="right"/>' +
  '<path d="m25,23 a6,6 0 0 0 2,3.5" class="right"/>' +
  '<path d="m25,21 a8,8 0 0 1 -4,8" class="left"/>' +
  '<path d="m25,23 a6,6 0 0 1 -3,6" class="left"/>' +
  '<path d="m25,24 a9,9 0 0 0 6,8" class="right"/>' +
  '<path d="m25,26 a8,8 0 0 0 5,6.5" class="right"/>' +
  '<path d="m25,29 a8,8 0 0 0 3,3.5" class="right"/>' +
  '<path d="m25,25 a9,9 0 0 1 -6,9" class="left"/>' +
  '<path d="m25,27 a8,8 0 0 1 -5,7.5" class="left"/>' +
  '<path d="m25,28 a7,7 0 0 1 -3,6.5" class="left"/>' +
'</svg>';

$(document).ready(loaded);

function loaded() {
  buildTrees(20);
  
  TweenMax.set($('.tree path:not(.trunk)'), {drawSVG:0});
  TweenMax.staggerFrom('.tree', 1, {onStart:animateTree, onStartParams:["{self}"]}, 0.1);
  
  $('.tree .trunk').click(shakeTree).hover(shakeTree);
}

function animateTree(tree) {
  var $this = tree.target;
  var branches = $('path:not(.trunk)', $this),
      leftBranches = $('path.left', $this),
      rightBranches = $('path.right', $this)
      tl = new TimelineMax();
  
  TweenMax.set(leftBranches, {rotation: -20, transformOrigin: 'top right'});
  TweenMax.set(rightBranches, {rotation: 20});
  
  tl.to($($this), 0.75, {
      attr: {
        viewBox:'15 -3 20 40'
      },
      ease: Back.easeOut
    })
    .add(TweenMax.staggerTo(branches, 0.5, {drawSVG:'100%', ease: Power1.easeOut}, 0.03), '-=0.25')
    .add(TweenMax.staggerTo(branches, 2, {rotation: 0, ease: Elastic.easeOut}, 0.03), '-=1.25');
}

function shakeTree() {
  var leftBranches = $('~path.left', this),
      rightBranches = $('~path.right', this),
      tl = new TimelineMax();
  
  tl.add(TweenMax.staggerTo(leftBranches, .1, {rotation: -5, ease: Power1.easeOut}, 0.03), 0)
    .add(TweenMax.staggerTo(rightBranches, .1, {rotation: 5, ease: Power1.easeOut}, 0.03), 0)
    .add(TweenMax.staggerTo(leftBranches, 2, {rotation: 0, ease: Elastic.easeOut}, 0.03), .1)
    .add(TweenMax.staggerTo(rightBranches, 2, {rotation: 0, ease: Elastic.easeOut}, 0.03), .1);
}

function buildTrees(count) {
  for (var i = 0; i < count; i++) {
    $('#trees').append( Math.random() > 0.25 ? tree1 : tree2);
  }
}