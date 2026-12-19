extends Node2D

# A complete reading example. Write the course's transfer tasks independently.
# Movement uses manual Node2D displacement, not CharacterBody2D.move_and_slide().
enum State { TITLE, PLAYING, OVER }
var state := State.TITLE
var player := Vector2(320, 340)
var hazards: Array[Rect2] = []
var elapsed := 0.0
var spawn_left := 0.0
var lane := 0
const SPEED := 220.0
const RADIUS := 10.0

func start_game() -> void:
    player = Vector2(320, 340)
    hazards.clear()
    elapsed = 0.0
    spawn_left = 0.0
    lane = 0
    state = State.PLAYING

func _process(delta: float) -> void:
    if Input.is_action_just_pressed("ui_accept") and state != State.PLAYING:
        start_game()
    if state == State.PLAYING:
        var direction := Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
        player += direction * SPEED * delta
        player.x = clampf(player.x, RADIUS, 640.0 - RADIUS)
        player.y = clampf(player.y, 52.0, 420.0 - RADIUS)
        elapsed += delta
        spawn_left -= delta
        if spawn_left <= 0.0:
            hazards.append(Rect2(50.0 + lane * 120.0, 40.0, 30.0, 24.0))
            lane = (lane + 1) % 5
            spawn_left += 0.8
        for index in range(hazards.size() - 1, -1, -1):
            var box := hazards[index]
            box.position.y += 130.0 * delta
            hazards[index] = box
            # ponytail: approximate square hitbox; use CollisionShape2D for precise physics.
            if box.grow(RADIUS).has_point(player):
                state = State.OVER
            if box.position.y > 440.0:
                hazards.remove_at(index)
    queue_redraw()

func _draw() -> void:
    var font := ThemeDB.fallback_font
    var green := Color(0.19, 0.36, 0.28)
    draw_line(Vector2(0, 42), Vector2(640, 42), Color(0.7, 0.75, 0.65), 2.0)
    draw_string(font, Vector2(18, 28), "LOOK UP   Time: %.1f" % elapsed,
        HORIZONTAL_ALIGNMENT_LEFT, -1, 20, green)
    if state == State.TITLE:
        draw_string(font, Vector2(125, 175), "Dodge the falling rectangles", HORIZONTAL_ALIGNMENT_LEFT, -1, 26, green)
        draw_string(font, Vector2(150, 225), "Enter / Space: start   Arrows: move", HORIZONTAL_ALIGNMENT_LEFT, -1, 20, green)
    else:
        for box in hazards:
            draw_rect(box, Color(0.7, 0.4, 0.2))
        draw_circle(player, RADIUS, green)
        if state == State.OVER:
            draw_rect(Rect2(90, 155, 460, 100), Color(0.96, 0.97, 0.94, 0.96))
            draw_string(font, Vector2(180, 192), "Game over", HORIZONTAL_ALIGNMENT_LEFT, -1, 28, green)
            draw_string(font, Vector2(155, 230), "Enter / Space: restart", HORIZONTAL_ALIGNMENT_LEFT, -1, 22, green)
