(function() {
  angular
    .module('werewolf.play.playerItem', [])
    .component('playerItem', {
      templateUrl: 'js/components/play/player-item/player-item.tpl.html',
      controller: PlayerItemController,
      bindings: {
        player  : '<',
        canLynch: '<'
      }
    });

  function PlayerItemController(gameState) {
    var $ctrl = this;

    $ctrl.gameState = gameState;

    $ctrl.onTap = onTap;

    /**
     * Living players can be lynched; dead players can be un-killed
     */
    function onTap() {
      if (!$ctrl.player.alive) {
        gameState.confirmRevive($ctrl.player);
      } else if ($ctrl.canLynch) {
        gameState.lynchPlayer($ctrl.player);
      }
    }
  }
})();
