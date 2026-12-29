from flask import Flask, render_template

app = Flask(__name__, static_folder="static", static_url_path="/static")

# Route for index.html
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/index.html')
def index_html():
    return render_template('index.html')

# Route for dashboard.html
@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/dashboard.html')
def dashboard_html():
    return render_template('dashboard.html')

# Route for diet.html
@app.route('/diet')
def diet():
    return render_template('diet.html')

@app.route('/diet.html')
def diet_html():
    return render_template('diet.html')

# Route for workout.html
@app.route('/workout')
def workout():
    return render_template('workout.html')

@app.route('/workout.html')
def workout_html():
    return render_template('workout.html')

# Route for workout single muscle categories
@app.route('/workout/single')
def workout_single():
    return render_template('workout_single.html')

@app.route('/workout/single.html')
def workout_single_html():
    return render_template('workout_single.html')

# Route for specific muscle exercises
@app.route('/workout/single/<muscle>')
def workout_muscle(muscle):
    return render_template('workout_muscle.html', muscle=muscle.capitalize())

@app.route('/workout/single/<muscle>.html')
def workout_muscle_html(muscle):
    return render_template('workout_muscle.html', muscle=muscle.capitalize())

# Route for individual exercise
@app.route('/workout/single/<muscle>/<int:index>')
def workout_exercise(muscle, index):
    return render_template('workout_exercise.html', muscle=muscle.capitalize(), index=index)

@app.route('/workout/single/<muscle>/<int:index>.html')
def workout_exercise_html(muscle, index):
    return render_template('workout_exercise.html', muscle=muscle.capitalize(), index=index)

if __name__ == '__main__':
    app.run(debug=True)