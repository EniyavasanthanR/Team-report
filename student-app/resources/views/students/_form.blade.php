<div>
    <label for="name">Student Name</label>

    <input
        type="text"
        id="name"
        name="name"
        value="{{ old('name', $student->name ?? '') }}"
        required
    >

    @error('name')
        <p class="error">{{ $message }}</p>
    @enderror
</div>

<div>
    <label for="phone_number">Phone Number</label>

    <input
        type="tel"
        id="phone_number"
        name="phone_number"
        value="{{ old('phone_number', $student->phone_number ?? '') }}"
        maxlength="20"
        placeholder="Enter phone number"
    >

    @error('phone_number')
        <p class="error">{{ $message }}</p>
    @enderror
</div>

<div>
    <label for="email">Email</label>

    <input
        type="email"
        id="email"
        name="email"
        value="{{ old('email', $student->email ?? '') }}"
        required
    >

    @error('email')
        <p class="error">{{ $message }}</p>
    @enderror
</div>

<div>
    <label for="age">Age</label>

    <input
        type="number"
        id="age"
        name="age"
        min="1"
        max="100"
        value="{{ old('age', $student->age ?? '') }}"
        required
    >

    @error('age')
        <p class="error">{{ $message }}</p>
    @enderror
</div>

<div>
    <label for="course_id">Course</label>

    <select name="course_id" id="course_id" required>
        <option value="">Select Course</option>

        @foreach($courses as $course)
            <option
                value="{{ $course->id }}"
                @selected(old('course_id', $student->course_id ?? '') == $course->id)
            >
                {{ $course->course_name }}
            </option>
        @endforeach
    </select>

    @error('course_id')
        <p class="error">{{ $message }}</p>
    @enderror
</div>

<button type="submit">{{ $buttonText }}</button>