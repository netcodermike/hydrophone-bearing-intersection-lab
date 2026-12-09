# Hydrophone Bearing Intersection Lab

Move two hydrophones and compare how angle uncertainty changes the estimated intersection of their bearings.

[Open the browser app](https://surfingcoder.com/apps/hydrophone-bearing-intersection-lab/)

![Capture of the running app](docs/demo.webp)

This classroom model uses synthetic positions and ideal rays. The shaded area is the overlap of the two angle ranges inside the plotted window. Parallel rays and intersections behind a sensor have no unique forward fix.

## Run and verify

Select **Set B uncertainty separately** to compare unequal measurement errors. The nominal fix stays put while the shaded overlap changes.

Run `python -m http.server 8000` from this directory and open [localhost:8000](http://localhost:8000/). No JavaScript dependencies or accounts are required.

Run `node --test` with Node.js 22 or newer to verify the model.
