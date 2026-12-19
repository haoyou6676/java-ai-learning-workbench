extends SceneTree

# Run against an extracted game-project directory with --headless --path.
const Game = preload("res://Main.gd")
const Scene = preload("res://Main.tscn")
var failures: Array[String] = []

func _initialize() -> void:
    call_deferred("verify")

func expect(condition: bool, message: String) -> void:
    if not condition:
        failures.append(message)

func verify() -> void:
    var game: Game = Scene.instantiate()
    root.add_child(game)
    game.set_process(false)
    await process_frame
    game._process(0.1)
    expect(game.state == Game.State.TITLE and game.elapsed == 0.0 and game.hazards.is_empty(), "Title waits for input")

    Input.action_press("ui_accept")
    game._process(0.0)
    Input.action_release("ui_accept")
    expect(game.state == Game.State.PLAYING and game.hazards.size() == 1, "Start spawns the first hazard")

    var start := game.player
    Input.action_press("ui_right")
    game._process(0.1)
    Input.action_release("ui_right")
    expect(is_equal_approx(game.player.distance_to(start), 22.0), "Horizontal movement applies elapsed time")
    start = game.player
    Input.action_press("ui_right")
    Input.action_press("ui_up")
    game._process(0.1)
    Input.action_release("ui_right")
    Input.action_release("ui_up")
    expect(is_equal_approx(game.player.distance_to(start), 22.0), "Diagonal and horizontal speeds agree")
    start = game.player
    game._process(0.1)
    expect(game.player.is_equal_approx(start), "Releasing movement keys stops the player")

    game.player.x = 629.0
    Input.action_press("ui_right")
    game._process(0.1)
    Input.action_release("ui_right")
    expect(is_equal_approx(game.player.x, 630.0), "Movement stays inside the viewport")

    for attempt in range(3):
        await process_frame
        game.hazards.append(Rect2(game.player - Vector2(5, 5), Vector2(30, 24)))
        game._process(0.01)
        expect(game.state == Game.State.OVER, "Collision ends round %d" % attempt)
        var stopped := game.elapsed
        game._process(0.1)
        expect(game.elapsed == stopped, "The timer freezes when the round ends")

        Input.action_press("ui_accept")
        game._process(0.0)
        Input.action_release("ui_accept")
        expect(game.state == Game.State.PLAYING and game.elapsed == 0.0 and game.hazards.size() == 1
            and game.player == Vector2(320, 340), "Restart resets round %d" % attempt)

    game.free()
    for failure in failures:
        push_error(failure)
    if failures.is_empty():
        print("Godot starter: launch, input, movement, bounds, collision, timer and three restarts passed.")
    quit(0 if failures.is_empty() else 1)
