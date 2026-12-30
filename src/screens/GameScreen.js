import React, { useEffect } from 'react';

import { View, StyleSheet, StatusBar } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useGameStore } from '../store/gameStore';

import LudoBoard from '../components/board/LudoBoard';
import GameHeader from '../components/game/GameHeader';
import TurnIndicator from '../components/game/TurnIndicator';
import PlayerDice from '../components/game/PlayerDice';

// import DeveloperTestPanel from '../components/game/DeveloperTestPanel';

export default function GameScreen({ navigation }) {
  const gameState = useGameStore(state => state.gameState);
  const movableTokens = useGameStore(state => state.movableTokens);

  const rollDice = useGameStore(state => state.rollDice);
  const moveToken = useGameStore(state => state.moveToken);
  const resetGame = useGameStore(state => state.resetGame);

  // Automatically open the winner screen when the game finishes.
  useEffect(() => {
    if (!gameState.winner) return;

    navigation.replace('Winner', {
      winner: gameState.winner,
      modeId: gameState.modeId,
    });
  }, [gameState.winner, gameState.modeId, navigation]);

  const players = gameState.players.map((player, index) => ({
    ...player,
    name: player.color.toUpperCase(),
    playerIndex: index,
  }));

  const currentPlayer = players[gameState.currentPlayerIndex];

  const getPlayer = color =>
    players.find(player => player.color.toLowerCase() === color);

  const renderPlayerDice = color => {
    const player = getPlayer(color);

    return (
      <PlayerDice
        player={player}
        isCurrentPlayer={player?.playerIndex === gameState.currentPlayerIndex}
        diceValue={gameState.diceValue}
        isDiceRolled={gameState.isDiceRolled}
        winner={gameState.winner}
        onRollDice={rollDice}
      />
    );
  };

  const turnMessage = gameState.winner
    ? 'GAME FINISHED'
    : !gameState.isDiceRolled
    ? `${currentPlayer?.name || 'PLAYER'}: ROLL THE DICE`
    : movableTokens.length > 0
    ? `${currentPlayer?.name || 'PLAYER'}: SELECT A PAWN`
    : `${currentPlayer?.name || 'PLAYER'}: NO MOVES AVAILABLE`;

  const winnerMessage = gameState.winner
    ? gameState.winner.type === 'team'
      ? `TEAM ${gameState.winner.id} WINS!`
      : `${gameState.winner.color.toUpperCase()} WINS!`
    : null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      <GameHeader navigation={navigation} onReset={resetGame} />

      <TurnIndicator
        player={currentPlayer}
        message={turnMessage}
        winnerMessage={winnerMessage}
        hasWinner={!!gameState.winner}
      />

      {/* {__DEV__ && <DeveloperTestPanel />} */}

      <View style={styles.boardSection}>
        <View style={styles.diceRow}>
          <View style={styles.playerSlot}>{renderPlayerDice('red')}</View>

          <View style={styles.playerSlot}>{renderPlayerDice('blue')}</View>
        </View>

        <View style={styles.boardArea}>
          <LudoBoard
            players={players}
            gameState={gameState}
            movableTokens={movableTokens}
            moveToken={moveToken}
          />
        </View>

        <View style={styles.diceRow}>
          <View style={styles.playerSlot}>{renderPlayerDice('green')}</View>

          <View style={styles.playerSlot}>{renderPlayerDice('yellow')}</View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
  },

  boardSection: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  diceRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingVertical: 3,
  },

  playerSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  boardArea: {
    width: '100%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
